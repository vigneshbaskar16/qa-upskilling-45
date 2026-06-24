function reverseString(str) {
  return str.split('').reverse().join('');
}

function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

function isAnagram(str1, str2) {
  const normalize = (s) => s.toLowerCase().split('').sort().join('');
  return normalize(str1) === normalize(str2);
}

function capitalizeWords(str) {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function charFrequency(str) {
  const freq = {};
  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }
  return freq;
}

// Calls to prove they work
console.log(`Reverse of "cypress": ${reverseString('cypress')}`);
console.log(`Vowels in "automation": ${countVowels('automation')}`);
console.log(`"listen" and "silent" anagrams? ${isAnagram('listen', 'silent')}`);
console.log(`Capitalized: ${capitalizeWords('manual qa to sdet')}`);
console.log('Char frequency of "test":', charFrequency('test'));

module.exports = { reverseString, countVowels, isAnagram, capitalizeWords, charFrequency };