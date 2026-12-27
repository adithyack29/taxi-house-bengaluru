import { useState } from 'react';
import { CheckCircle, Copy } from 'lucide-react';
import { bookingNumbers, paymentLabel } from '../lib/booking-search';

const TONES = {
  paid: 'bg-green-500/10 text-green-600',
  unpaid: 'bg-orange-500/10 text-orange-600',
  neutral: 'bg-slate-100 text-slate-500',
};

/** Every number a client might quote for this booking, with its payment status beside it. */
export default function BookingNumbers({ booking, className = '' }) {
  const [copied, setCopied] = useState(null);
  const numbers = bookingNumbers(booking);
  const payment = paymentLabel(booking.payment_status);

  const copy = async (number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(number);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error('Could not copy the order number:', error);
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-1 ${className}`}>
      {numbers.map((number) => (
        <button
          key={number}
          type="button"
          onClick={() => copy(number)}
          title="Copy number"
          aria-label={`Copy ${number}`}
          className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-100 text-[10px] font-mono font-bold text-slate-700 whitespace-nowrap transition-colors"
        >
          {number}
          {copied === number ? <CheckCircle size={10} className="text-green-600" /> : <Copy size={10} className="text-slate-400" />}
        </button>
      ))}
      {numbers.length === 0 && <span className="text-[9px] font-bold text-slate-400">No order number</span>}
      <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-lg whitespace-nowrap ${TONES[payment.tone]}`}>
        {payment.text}
      </span>
    </div>
  );
}
