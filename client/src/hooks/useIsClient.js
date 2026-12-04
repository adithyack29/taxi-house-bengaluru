import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/**
 * false during the build-time prerender and while the browser hydrates that HTML, true afterwards
 * (and straight away for pages the browser renders itself). Use it to keep anything that depends on
 * the visitor (the URL's query string, today's date) out of the first render, so hydration matches.
 */
export const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);
