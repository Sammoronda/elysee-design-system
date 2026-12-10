import { describe, expect, it } from "vitest";
import { chunk, lastN, sum } from "../../src/plant/liste";

describe("liste", () => {
  it("summiert", () => {
    expect(sum([1, 2, 3])).toBe(6);
  });
  it("teilt in Bloecke", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
  it("liefert Nullen bei n<=0", () => {
    expect(lastN([1, 2, 3], 0)).toEqual([]);
  });
});
