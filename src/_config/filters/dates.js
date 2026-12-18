import { DateTime } from "luxon";

export const w3Date = (dateObj) => {
  return DateTime.fromJSDate(dateObj, { zone: "utc" }).toISO();
};

// Displayed dates come in three lengths, all in sentence case. The post and
// page metadata uppercase theirs in CSS, so screen readers still hear "Nov"
// as a word rather than spelling out N-O-V; the lists show them as written.

// The full date, for a single post or page: "Nov 9, 2026".
export const htmlDate = (dateObj) => {
  return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('MMM d, yyyy');
};

// Month and year, for the lists of posts that run across years (the home
// page, a short topic): "Nov 2026".
export const monthYear = (dateObj) => {
  return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('MMM yyyy');
};

// Month and day, for the archives, where each year is a section of its own
// and its heading already says the year: "Nov 9".
export const monthDay = (dateObj) => {
  return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('MMM d');
};

// A project's date is a year with an optional month, so it reads "Mar 2011"
// when the month is known and "2011" when it is not — never a guessed month.
export const projectDate = (year, month) => {
  if (!month) {
    return String(year);
  }

  return DateTime.fromObject({ year, month }, { zone: "utc" }).toFormat('MMM yyyy');
};
