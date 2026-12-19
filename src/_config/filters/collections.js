export const head = (array, n) => {
  if (!Array.isArray(array) || array.length === 0) {
    return [];
  }

  if (n < 0) {
    return array.slice(n);
  }

  return array.slice(0, n);
};

// Support nested properties like "data.title"
const valueAt = (item, key) => key.split('.').reduce((val, k) => val?.[k], item);

export const filter = (array, key, value) => {
  return array.filter(item => valueAt(item, key) === value);
}

// Splits a list of posts into years, for the archives: [{ year, items }],
// newest year first, each year's posts in the order given. The year is read
// in UTC, the zone every date filter displays in, so a post's section always
// agrees with the date printed beside it.
export const groupByYear = (items) => {
  if (!Array.isArray(items)) {
    return [];
  }

  const groups = new Map();
  for (const item of items) {
    const year = item.date.getUTCFullYear();
    if (!groups.has(year)) {
      groups.set(year, []);
    }
    groups.get(year).push(item);
  }

  return [...groups.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, yearItems]) => ({ year, items: yearItems }));
};
