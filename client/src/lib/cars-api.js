/**
 * Read the live fleet + rates (Supabase `cars`, edited in /admin) with one plain REST call.
 *
 * Public pages only need this one read, so they no longer download the whole Supabase client
 * (~180 KB) just for it. The request is the same one supabase-js sends for a visitor who is not
 * signed in: same table, same filter, same anon key, so the same rows come back and rates stay live.
 * Booking, payment and admin still use the full client in lib/supabase.js.
 */
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export async function fetchAvailableCars({ timeoutMs = 10000 } = {}) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(`${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/cars?select=*&is_available=eq.true`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, Accept: 'application/json' },
      signal: ctrl?.signal,
    });
    if (!res.ok) throw new Error(`cars request failed (${res.status})`);
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}
