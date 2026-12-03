import { useEffect, useState } from 'react';

/**
 * Returns the current time and refreshes it on an interval so the date and
 * greeting stay correct when the page is left open across midnight.
 */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(interval);
  }, [intervalMs]);

  return now;
}
