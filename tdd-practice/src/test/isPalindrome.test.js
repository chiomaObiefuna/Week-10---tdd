import { describe, test, it,expect } from "vitest";
import {isPalindrome} from "../functions/isPalindrome"


describe('isPalindrome function', () => {
  test('returns true for "racecar"', () => {
    expect(isPalindrome('racecar')).toBe(true)
  })

  test('returns false for "hello"', () => {
    expect(isPalindrome( 'hello' )).toBe(false)
  })

})