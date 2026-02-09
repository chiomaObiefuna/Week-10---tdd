import { describe, test, it,expect } from "vitest";
import { reverseString } from "../functions/reverseString"

describe('reverseString', () => {
  test('reverseString "bedsheet" to "teehsdeb"', () => {
    expect(reverseString('bedsheet')).toBe('teehsdeb')
  })

  test('reverseString "hello" to "olleh"', () => {
    expect(reverseString('hello')).toBe('olleh')
  })

})