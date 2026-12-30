import { describe, expect, test } from "vitest";
import { blackMarketSizeError } from "../../src/lib/options";

describe("blackMarketSizeError", () => {
  test.each([1, 15, 60])("accepts %i", (size) => {
    expect(blackMarketSizeError(size)).toBeNull();
  });

  test.each([0, -1, 61, 1.5, Number.NaN, Number.POSITIVE_INFINITY, null, undefined, "15"])(
    "rejects %s",
    (size) => {
      expect(blackMarketSizeError(size)).toBe(
        "Black Market deck size must be a whole number between 1 and 60.",
      );
    },
  );
});
