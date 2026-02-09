export function isPalindrome(str) {
  const cleanStr = str.toLowerCase();
  const reversed = 
  cleanStr.split('').reverse().join('');
  return cleanStr === reversed;
}