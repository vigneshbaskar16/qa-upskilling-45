const { reverseString } = require('../utils/helpers');

function isPalindrome(str) {
  return str === reverseString(str);
}

console.log(`Is "madam" a palindrome? ${isPalindrome('madam')}`);
console.log(`Is "hello" a palindrome? ${isPalindrome('hello')}`);