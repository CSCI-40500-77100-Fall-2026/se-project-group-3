import { describe, test, expect } from "vitest";
import { gradeFor } from "../Game.jsx";

  describe("valid partitions (one representative per grade)", () => {
    test("100 returns SS", () => {
      expect(gradeFor(100)).toBe("SS");
    });

    test("97 returns S", () => {
      expect(gradeFor(97)).toBe("S");
    });

    test("92 returns A", () => {
      expect(gradeFor(92)).toBe("A");
    });

    test("82 returns B", () => {
      expect(gradeFor(82)).toBe("B");
    });

    test("72 returns C", () => {
      expect(gradeFor(72)).toBe("C");
    });

    test("62 returns D", () => {
      expect(gradeFor(62)).toBe("D");
    });

    test("0 returns D (lowest possible accuracy)", () => {
      expect(gradeFor(0)).toBe("D");
    });
  });

  describe("boundaries (on the threshold vs just below)", () => {
    test("100 returns SS", () => {
      expect(gradeFor(100)).toBe("SS");
    });

    test("99.99 returns S", () => {
      expect(gradeFor(99.99)).toBe("S");
    });

    test("95 returns S", () => {
      expect(gradeFor(95)).toBe("S");
    });

    test("94.99 returns A", () => {
      expect(gradeFor(94.99)).toBe("A");
    });

    test("90 returns A", () => {
      expect(gradeFor(90)).toBe("A");
    });

    test("89.99 returns B", () => {
      expect(gradeFor(89.99)).toBe("B");
    });

    test("80 returns B", () => {
      expect(gradeFor(80)).toBe("B");
    });

    test("79.99 returns C", () => {
      expect(gradeFor(79.99)).toBe("C");
    });

    test("70 returns C", () => {
      expect(gradeFor(70)).toBe("C");
    });

    test("69.99 returns D", () => {
      expect(gradeFor(69.99)).toBe("D");
    });
  });

  describe("invalid input", () => {
    test("undefined returns D", () => {
      expect(gradeFor(undefined)).toBe("D");
    });
      });
