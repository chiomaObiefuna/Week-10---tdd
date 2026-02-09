import { describe, test, it,expect } from "vitest";
import { add} from "../functions/add";


describe ('add', () => {
  it('should add 2 + 3 to equals 5', () => {
    expect(add(2, 3)).toBe(5)
  })

   it('should add -1 + 1 to equal 0', () => {
    expect(add(-1, 1)).toBe(0)
  })
}) 