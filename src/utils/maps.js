export function isExternalHref(href) {
  return typeof href === "string" && /^https?:\/\//.test(href);
}

export function createGoogleMapsLinks(query, zoom = 15) {
  const encodedQuery = encodeURIComponent(query);

  return {
    href: `https://maps.google.com/?q=${encodedQuery}`,
    embedSrc: `https://maps.google.com/maps?q=${encodedQuery}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`,
  };
}

export function getBranchMapQuery(branch) {
  if (!branch) {
    return "Ca Phe Dam Ho Chi Minh City";
  }

  return branch.mapQuery ?? branch.address ?? branch.name ?? "Ca Phe Dam Ho Chi Minh City";
}
