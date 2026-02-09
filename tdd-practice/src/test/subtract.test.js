import { describe, test, it,expect } from "vitest";
import {subtract} from "../functions/subtract";

describe ('subtract', () => {
  it('should subtract 7 - 2 to equal 5', () => {
    expect(subtract(7, 2)).toBe(5);
  })

  it ('should subtract 2 - 5 to equal -3', () => {
    expect(subtract(2, 5)).toBe(-3)
  });
})