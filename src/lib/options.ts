export const BLACK_MARKET_SIZE_LIMITS = { min: 1, max: 60 } as const;

/** Return an error unless *size* is a whole number within the supported limits. */
export function blackMarketSizeError(size: unknown): string | null {
  const { min, max } = BLACK_MARKET_SIZE_LIMITS;
  if (typeof size === "number" && Number.isInteger(size) && size >= min && size <= max) {
    return null;
  }
  return `Black Market deck size must be a whole number between ${min} and ${max}.`;
}
