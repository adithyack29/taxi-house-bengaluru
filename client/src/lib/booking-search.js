/**
 * Order numbers and search for the Bookings tab in /admin.
 *
 * A client can quote either number, so both are shown and both are searchable:
 *  - order_1798181024389: the online payment order (outstation round trips)
 *  - TH-ABC123: the booking reference on the confirmation page and in the WhatsApp enquiry
 * Bookings made before references existed may have neither.
 */
const compact = (s) => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const digits = (s) => String(s ?? '').replace(/\D/g, '');

export function bookingNumbers(booking) {
  return [
    booking.cashfree_order_id || booking.razorpay_order_id,
    booking.audit_data?.booking_ref,
  ].filter(Boolean).map(String);
}

// "order_1798181024389" is often quoted without its prefix, so compare on the part that is unique.
const numberKeys = (booking) => bookingNumbers(booking).map((n) => compact(n.replace(/^order_/i, '')));

// Phone numbers inside a longer text: runs of digits, allowing spaces, dashes and brackets between them.
const phonesIn = (text) => (text.match(/\d(?:[\s()-]*\d)*/g) || [])
  .flatMap((run) => [digits(run), ...run.split(/\s+/).map(digits)])
  .filter((d) => d.length >= 10 && d.length <= 12)
  .map((d) => d.slice(-10));

/**
 * Takes an order number, a name, a phone number, part of any of these, or a client's whole message.
 * The most exact kind of match wins: a full number in the text, then a full phone number, then parts.
 */
export function searchBookings(bookings, query) {
  const text = String(query ?? '').normalize('NFKC').trim();
  const whole = compact(text);
  if (!whole) return bookings;

  const byNumber = bookings.filter((b) => numberKeys(b).some((k) => k.length >= 7 && whole.includes(k)));
  if (byNumber.length) return byNumber;

  const phones = phonesIn(text);
  const byPhone = bookings.filter((b) => {
    const phone = digits(b.phone).slice(-10);
    return phone.length === 10 && phones.includes(phone);
  });
  if (byPhone.length) return byPhone;

  const words = text.split(/\s+/).map(compact).filter(Boolean);
  return bookings.filter((b) => {
    const fields = [b.user_name, b.phone, ...bookingNumbers(b)].map(compact);
    return words.every((w) => fields.some((f) => f.includes(w)));
  });
}

/** Only "paid" may ever read as paid; every other status is spelled out. */
export function paymentLabel(status) {
  if (status === 'paid') return { text: 'Paid', tone: 'paid' };
  if (status === 'booked_via_whatsapp') return { text: 'WhatsApp booking', tone: 'neutral' };
  if (!status) return { text: 'No payment recorded', tone: 'neutral' };
  return { text: String(status).replace(/_/g, ' '), tone: 'unpaid' };
}
