import { describe, test, it,expect } from "vitest";
import { findMax } from "../functions/findMax";


describe('findMax', () => {
  it('should find the largest number in [1, 3, 5, 2]', () => {
    expect(findMax([1, 3, 5, 2])).toBe(5);
  })


  it('should find max in [-5, -2, -10]', () => {
    expect(findMax([-5, -2, -10])).toBe(-2);
  })
})