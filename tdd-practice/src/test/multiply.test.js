import{ describe, test, it, expect, should } from "vitest"
import {multiply} from "../functions/multiply";
 
describe ('multiply', () => {
  it ('should multiply 4 * 2 to equal 6',() => {
    expect(multiply (4, 2)).toBe(8)
  });

  it('should multiply 5 * 0 to equal 0', () => {
    expect(multiply (5, 0)).toBe(0)
  });
})