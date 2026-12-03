const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

/**
 * "Friday 04 December 2026" — en-GB gives a comma after the weekday.
 */
export function formatDisplayDate(date = new Date()) {
  return DATE_FORMATTER.format(date).replace(',', '');
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();

  if (hour < 5) return 'Good Night';
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 22) return 'Good Evening';
  return 'Good Night';
}
