import { describe, test, it, expect } from "vitest";
import { divide } from "../functions/divide";

describe('divide', () => {
  test('divide 6 / 2 to equal 3', () => {
    expect(divide(6, 2)).toBe(3)
  });
  
  test('divide by zero returns null', () => {
    expect(divide(5, 0)).toBe(null)
    })
})