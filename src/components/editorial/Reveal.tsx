import { useRef } from 'react';

/** Keep section copy visible in its natural position as the page scrolls. */
export function useReveal() {
  return useRef<HTMLDivElement>(null);
}
