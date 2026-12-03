export function seededShuffle(items, seed) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return [...items].sort((a, b) => ((a * 7 + hash) % 11) - ((b * 7 + hash) % 11));
}
