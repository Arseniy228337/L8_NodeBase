function sortStrings(arr) {
  return arr.map(s => s.replace(/\s+/g, '')).sort();
}
module.exports = { sortStrings };
