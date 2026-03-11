export function getShippingFee(subtotal, region) {
  const domesticRegions = new Set(["CN", "HK", "MO"]);
  const freeShippingThreshold = 99;

  if (subtotal >= freeShippingThreshold && domesticRegions.has(region)) {
    return 0;
  }

  return domesticRegions.has(region) ? 12 : 35;
}

export function normalizeAddress(input) {
  if (!input) {
    return "";
  }

  return String(input).trim().replace(/\s+/g, " ");
}
