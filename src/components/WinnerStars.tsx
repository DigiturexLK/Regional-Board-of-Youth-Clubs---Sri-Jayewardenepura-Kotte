import { useState } from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../language';

/**
 * One star for each year won. Hovering over, tapping or focusing a star says which year.
 * The text appears above the nearest `relative` parent, so that it stays on the screen on phones.
 */
const WinnerStars = ({ years }: { years: number[] }) => {
  const { t } = useLanguage();
  const [openYear, setOpenYear] = useState<number | null>(null);

  const winText = (year: number) => t('{year} Sri Jayewardenepura Kotte Annual Youth Club Meet Winners', { year });

  return (
    <div className="flex flex-shrink-0" onMouseLeave={() => setOpenYear(null)}>
      {years.map((year) => (
        <button
          key={year}
          type="button"
          aria-label={winText(year)}
          className="p-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          onMouseEnter={() => setOpenYear(year)}
          onFocus={() => setOpenYear(year)}
          onClick={() => setOpenYear(year)}
          onBlur={() => setOpenYear(null)}
          onKeyDown={(e) => e.key === 'Escape' && setOpenYear(null)}
        >
          <Star size={24} className="text-yellow-500 fill-yellow-400" aria-hidden="true" />
        </button>
      ))}
      {openYear !== null && (
        <div
          aria-hidden="true"
          className="absolute bottom-full left-0 mb-1 w-64 max-w-full rounded-lg bg-navy-900 text-white text-sm font-medium text-center px-3 py-2 shadow-lg z-10 pointer-events-none"
        >
          {winText(openYear)}
        </div>
      )}
    </div>
  );
};

export default WinnerStars;
