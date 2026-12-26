// The three smaller logos come from a low-resolution picture, so keep them
// at about this size until larger files are available.
const logos = [
  {
    src: '/logos/divisional-youth-federation-kotte.png',
    alt: 'Divisional Youth Federation, Kotte',
    width: 441,
    height: 480,
    className: 'h-28',
  },
  { src: '/logos/youth-club.png', alt: 'Youth Club', width: 146, height: 118, className: 'h-20' },
  { src: '/logos/nysc.png', alt: 'National Youth Services Council (NYSC)', width: 130, height: 117, className: 'h-20' },
  { src: '/logos/youth-clubs-emblem.png', alt: 'Youth clubs emblem', width: 69, height: 117, className: 'h-20' },
];

const LogoStrip = () => (
  <div className="bg-white border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-20">
      {logos.map(({ className, ...logo }) => (
        <img key={logo.src} {...logo} className={`${className} w-auto`} />
      ))}
    </div>
  </div>
);

export default LogoStrip;
