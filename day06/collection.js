function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  for (const item of arr) {
    if (seen.has(item)) duplicates.add(item);
    seen.add(item);
  }
  return [...duplicates];
}

function groupWordsByLength(words) {
  const groups = {};
  for (const word of words) {
    const len = word.length;
    if (!groups[len]) groups[len] = [];
    groups[len].push(word);
  }
  return groups;
}

function sortByValue(obj) {
  return Object.entries(obj).sort((a, b) => b[1] - a[1]);
}

function twoSum(arr, target) {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(arr[i], i);
  }
  return null;
}

// Calls to prove they work
console.log(`Sum of [1,2,3,4,5]: ${sumArray([1, 2, 3, 4, 5])}`);
console.log(`Duplicates in [1,2,2,3,4,4,5]:`, findDuplicates([1, 2, 2, 3, 4, 4, 5]));
console.log('Grouped by length:', groupWordsByLength(['cat', 'dog', 'lion', 'ant']));
console.log('Sorted by value:', sortByValue({ a: 3, b: 9, c: 1 }));
console.log('Two-sum indices for target 9 in [2,7,11,15]:', twoSum([2, 7, 11, 15], 9));

module.exports = { sumArray, findDuplicates, groupWordsByLength, sortByValue, twoSum };