import { describe, it, expect } from "vitest";
import { shuffle, randomChoice } from "./index";

describe("shuffle", () => {
  it("should return an array of the same length", () => {
    const arr = [1, 2, 3, 4, 5];
    const result = shuffle(arr);
    expect(result.length).toBe(arr.length);
  });

  it("should contain all original elements", () => {
    const arr = [1, 2, 3, 4, 5];
    const result = shuffle(arr);
    expect(result.sort()).toEqual(arr.sort());
  });

  it("should not modify the original array", () => {
    const arr = [1, 2, 3, 4, 5];
    const original = [...arr];
    shuffle(arr);
    expect(arr).toEqual(original);
  });

  it("should handle empty arrays", () => {
    expect(shuffle([])).toEqual([]);
  });
});

describe("randomChoice", () => {
  it("should return an element from the array", () => {
    const arr = [1, 2, 3, 4, 5];
    const result = randomChoice(arr);
    expect(arr).toContain(result);
  });

  it("should return undefined for empty arrays", () => {
    expect(randomChoice([])).toBeUndefined();
  });

  it("should return the only element for single-element arrays", () => {
    expect(randomChoice([42])).toBe(42);
  });
});
