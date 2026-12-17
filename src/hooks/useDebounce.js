import { useEffect, useState } from 'react';

// Returns `value` only after it has stopped changing for `delay` ms.
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay);

    // A new value arrived before the delay ended: cancel the old timer.
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
