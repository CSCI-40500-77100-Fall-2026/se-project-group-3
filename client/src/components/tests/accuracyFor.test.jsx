import { describe, test, expect } from "vitest";
import { accuracyFor } from "../Game.jsx";

describe("valid partions", () => {
  test("returns 100% for all perfect hits", () => {
    const counts = { perfect: 10, great: 0, good: 0, missed: 0 };
    expect(accuracyFor(counts)).toBe(100);
  });

  test("returns correct percentage for mixed hits", () => {
    const counts = { perfect: 5, great: 3, good: 2, missed: 0 };
    expect(accuracyFor(counts)).toBeCloseTo(79);
  });

  test("returns correct percentage with missed notes", () => {
    const counts = { perfect: 4, great: 3, good: 2, missed: 1 };
    expect(accuracyFor(counts)).toBeCloseTo(69);
  });

  test("returns correct percentage with only missed notes", () => {
    const counts = { perfect: 0, great: 0, good: 0, missed: 10 };
    expect(accuracyFor(counts)).toBe(0);
  });

  test("returns 100% when no notes are attempted", () => { //current behavior
    const counts = { perfect: 0, great: 0, good: 0, missed: 0 };
    expect(accuracyFor(counts)).toBe(100);
  });
});

describe("boundary: 0 vs 1 attempted", () => {
    test("0 attempted returns 100", () => {
      expect(accuracyFor({ perfect: 0, great: 0, good: 0, missed: 0 })).toBe(100);
    });

    test("1 attempted, missed returns 0", () => {
      expect(accuracyFor({ perfect: 0, great: 0, good: 0, missed: 1 })).toBe(0);
    });
  });

describe("large and small values", () => {
test("one miss among 99 perfects is 99, not 100", () => {
  expect(accuracyFor({ perfect: 99, great: 0, good: 0, missed: 1 })).toBeCloseTo(99, 5);
});
});

describe("invalid input (documents current behavior)", () => {
    test("null counts throws TypeError", () => {
      expect(() => accuracyFor(null)).toThrow(TypeError);
    });

    test("missing keys silently return 100", () => { //
      expect(accuracyFor({ perfect: 1 })).toBe(100);
    });
  });