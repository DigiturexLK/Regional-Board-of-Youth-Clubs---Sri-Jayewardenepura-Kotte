import { useLanguage } from '../language';

// The Youth Club, NYSC and emblem files are small, so keep them at about this
// size until larger files are available.
const logos = [
  {
    src: '/logos/divisional-youth-federation-kotte.png',
    alt: 'Divisional Youth Federation, Kotte',
    width: 441,
    height: 480,
    className: 'h-28',
  },
  { src: '/logos/youth-club.png', alt: 'Youth Club', width: 142, height: 91, className: 'h-16' },
  { src: '/logos/nysc.png', alt: 'National Youth Services Council (NYSC)', width: 192, height: 170, className: 'h-20' },
  { src: '/logos/youth-clubs-emblem.png', alt: 'Youth clubs emblem', width: 137, height: 277, className: 'h-24' },
];

const LogoStrip = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-20">
        {logos.map(({ className, alt, ...logo }) => (
          <img key={logo.src} {...logo} alt={t(alt)} className={`${className} w-auto`} />
        ))}
      </div>
    </div>
  );
};

export default LogoStrip;
