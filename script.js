function uniteUnique(...arr) {
  // 1. Combine all the separate arrays into one single long list of numbers
  const flatList = arr.flat();

  // 2. Pass that list into a 'Set' which automatically throws away any duplicate numbers
  const uniqueSet = new Set(flatList);

  // 3. Convert that 'Set' back into a standard array format and return it
  return [...uniqueSet];
}

console.log(uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]));
// Output: [1, 3, 2, 5, 4]
