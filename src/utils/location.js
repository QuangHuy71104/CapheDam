export const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: false,
  timeout: 12000,
  maximumAge: 300000,
};

export const LOCATION_CONSENT_STORAGE_KEY = "caphedam-location-consent";
export const LOCATION_CONSENT_ALLOWED = "allowed";
export const LOCATION_CONSENT_DISMISSED = "dismissed";

const EARTH_RADIUS_KM = 6371;
const ROUTE_TABLE_ENDPOINT = "https://router.project-osrm.org/table/v1/driving/";
const routeDistanceCache = new Map();

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function isFiniteCoordinate(value) {
  return Number.isFinite(value);
}

function roundCoordinate(value, precision = 4) {
  return Number(value).toFixed(precision);
}

export function getDistanceInKm(origin, destination) {
  const originLatitude = origin?.latitude;
  const originLongitude = origin?.longitude;
  const destinationLatitude = destination?.lat;
  const destinationLongitude = destination?.lng;

  if (
    !isFiniteCoordinate(originLatitude) ||
    !isFiniteCoordinate(originLongitude) ||
    !isFiniteCoordinate(destinationLatitude) ||
    !isFiniteCoordinate(destinationLongitude)
  ) {
    return null;
  }

  const latitudeDelta = toRadians(destinationLatitude - originLatitude);
  const longitudeDelta = toRadians(destinationLongitude - originLongitude);
  const originLatitudeInRadians = toRadians(originLatitude);
  const destinationLatitudeInRadians = toRadians(destinationLatitude);
  const haversineDistance =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(originLatitudeInRadians) *
      Math.cos(destinationLatitudeInRadians) *
      Math.sin(longitudeDelta / 2) ** 2;

  return (
    2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(haversineDistance), Math.sqrt(1 - haversineDistance))
  );
}

function buildEmptyDistanceBranches(branches) {
  return branches.map((branch) => ({
    ...branch,
    distanceKm: null,
    distanceType: null,
  }));
}

function buildStraightLineBranches(branches, origin) {
  const branchesWithDistance = branches.map((branch) => ({
    ...branch,
    distanceKm: getDistanceInKm(origin, branch.coordinates),
    distanceType: "straight",
  }));

  return [...branchesWithDistance].sort((firstBranch, secondBranch) => {
    const firstDistance = firstBranch.distanceKm ?? Number.POSITIVE_INFINITY;
    const secondDistance = secondBranch.distanceKm ?? Number.POSITIVE_INFINITY;

    return firstDistance - secondDistance;
  });
}

function buildRouteCacheKey(origin, branches) {
  const originKey = `${roundCoordinate(origin.latitude)}:${roundCoordinate(origin.longitude)}`;
  const branchKey = branches
    .map((branch) => {
      const latitude = branch.coordinates?.lat;
      const longitude = branch.coordinates?.lng;

      return `${roundCoordinate(latitude)}:${roundCoordinate(longitude)}`;
    })
    .join("|");

  return `${originKey}->${branchKey}`;
}

async function fetchRouteDistanceSnapshot(origin, branches) {
  const destinationCoordinates = branches
    .map((branch) => branch.coordinates)
    .filter((coordinates) =>
      isFiniteCoordinate(coordinates?.lat) && isFiniteCoordinate(coordinates?.lng)
    );

  if (destinationCoordinates.length !== branches.length) {
    throw new Error("Missing branch coordinates");
  }

  const coordinates = [
    `${origin.longitude},${origin.latitude}`,
    ...destinationCoordinates.map((coordinates) => `${coordinates.lng},${coordinates.lat}`),
  ].join(";");
  const response = await fetch(
    `${ROUTE_TABLE_ENDPOINT}${coordinates}?sources=0&annotations=distance`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Routing service failed with status ${response.status}`);
  }

  const payload = await response.json();
  const routeDistances = payload?.distances?.[0];

  if (!Array.isArray(routeDistances) || routeDistances.length !== branches.length + 1) {
    throw new Error("Invalid routing payload");
  }

  return routeDistances.slice(1).map((distanceInMeters) =>
    Number.isFinite(distanceInMeters) ? distanceInMeters / 1000 : null
  );
}

async function getCachedRouteDistances(origin, branches) {
  const cacheKey = buildRouteCacheKey(origin, branches);
  const cachedPromise = routeDistanceCache.get(cacheKey);

  if (cachedPromise) {
    return cachedPromise;
  }

  const requestPromise = fetchRouteDistanceSnapshot(origin, branches)
    .then((snapshot) => {
      routeDistanceCache.set(cacheKey, Promise.resolve(snapshot));
      return snapshot;
    })
    .catch((error) => {
      routeDistanceCache.delete(cacheKey);
      throw error;
    });

  routeDistanceCache.set(cacheKey, requestPromise);
  return requestPromise;
}

export function createLocationDistanceSnapshot(branches, origin) {
  if (!origin) {
    return {
      branches: buildEmptyDistanceBranches(branches),
      distanceMode: "idle",
    };
  }

  return {
    branches: buildStraightLineBranches(branches, origin),
    distanceMode: "straight",
  };
}

export async function rankBranchesByTravelDistance(branches, origin) {
  if (!origin) {
    return createLocationDistanceSnapshot(branches, origin);
  }

  try {
    const routeDistances = await getCachedRouteDistances(origin, branches);
    const branchesWithRouteDistance = branches.map((branch, index) => ({
      ...branch,
      distanceKm: routeDistances[index],
      distanceType: Number.isFinite(routeDistances[index]) ? "route" : "straight",
    }));
    const sortedBranches = [...branchesWithRouteDistance].sort((firstBranch, secondBranch) => {
      const firstDistance =
        firstBranch.distanceKm ?? getDistanceInKm(origin, firstBranch.coordinates) ?? Number.POSITIVE_INFINITY;
      const secondDistance =
        secondBranch.distanceKm ?? getDistanceInKm(origin, secondBranch.coordinates) ?? Number.POSITIVE_INFINITY;

      return firstDistance - secondDistance;
    });

    return {
      branches: sortedBranches,
      distanceMode: "route",
    };
  } catch {
    return {
      branches: buildStraightLineBranches(branches, origin),
      distanceMode: "straight",
    };
  }
}
