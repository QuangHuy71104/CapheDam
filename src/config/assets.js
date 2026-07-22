const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, "") || "";
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || "";

function encodeStoragePath(path) {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

async function loadAssetRegistry() {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return new Map();
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/site_assets?select=asset_key,storage_bucket,storage_path,media_type,category,alt_text,description,sort_order&is_active=eq.true`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
        },
      },
    );

    if (!response.ok) {
      return new Map();
    }

    const assets = await response.json();
    return new Map(assets.map((asset) => [asset.asset_key, asset]));
  } catch {
    return new Map();
  }
}

const ASSET_REGISTRY = await loadAssetRegistry();

export function getAssetUrl(path) {
  if (!path || /^(?:https?:)?\/\//.test(path)) {
    return path;
  }

  const assetKey = path.replace(/^\//, "");
  const asset = ASSET_REGISTRY.get(assetKey);
  const bucket = asset?.storage_bucket ?? "website-assets";
  const storagePath = asset?.storage_path ?? assetKey;

  if (!SUPABASE_URL) {
    return path;
  }

  return `${SUPABASE_URL}/storage/v1/object/public/${encodeURIComponent(bucket)}/${encodeStoragePath(storagePath)}`;
}

export function getActivityMedia() {
  return Array.from(ASSET_REGISTRY.values())
    .filter(
      (asset) =>
        asset.category?.startsWith("activity-") &&
        asset.category !== "activity-poster" &&
        !asset.category.startsWith("activity-cover-"),
    )
    .sort((first, second) => first.sort_order - second.sort_order)
    .map((asset) => {
      const posterKey = asset.asset_key
        .replace(/^activities\/videos\//, "activities/posters/")
        .replace(/\.mp4$/i, ".jpg");

      return {
        type: asset.media_type,
        src: getAssetUrl(`/${asset.asset_key}`),
        poster: ASSET_REGISTRY.has(posterKey) ? getAssetUrl(`/${posterKey}`) : undefined,
        alt: asset.alt_text,
        description: asset.description,
        categoryTone: asset.category.replace(/^activity-/, ""),
      };
    });
}

export function getActivityCover(tone) {
  const cover = Array.from(ASSET_REGISTRY.values()).find(
    (asset) => asset.category === `activity-cover-${tone}`,
  );

  return cover ? getAssetUrl(`/${cover.asset_key}`) : undefined;
}
