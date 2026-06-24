function isEven(n) {
  return n % 2 === 0;
}

function maxOfThree(a, b, c) {
  return Math.max(a, b, c);
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

module.exports = { isEven, maxOfThree, reverseString };