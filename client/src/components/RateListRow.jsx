import { useBooking } from './BookingContext.jsx';

const DURATION_ORDER = [30, 60, 90, 120];

function formatBreakdown(prices) {
  return DURATION_ORDER.filter((d) => prices[d] != null)
    .map((d) => `${d} min: AED ${prices[d]}`)
    .join(' / ');
}

export function RateListRow({ pkg }) {
  const { openBooking } = useBooking();
  const durations = DURATION_ORDER.filter((d) => pkg.prices[d] != null);
  const headlinePrice = Math.min(...durations.map((d) => pkg.prices[d]));

  return (
    <div className="py-4">
      <div className="flex items-baseline gap-3">
        <span className="text-ivory font-medium">{pkg.name}</span>
        <span className="flex-1 min-w-[12px] border-b border-dotted border-ivory/30 translate-y-[-5px]" />
        <span className="font-serif text-lg text-brassLight font-semibold whitespace-nowrap shrink-0">
          AED {headlinePrice}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 mt-1.5">
        <p className="flex-1 min-w-0 text-xs text-ivory/50">({formatBreakdown(pkg.prices)})</p>
        <button
          onClick={() => openBooking({ service: pkg.name })}
          className="shrink-0 brass-btn px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
