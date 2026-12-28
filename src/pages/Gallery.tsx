import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../language';

interface Photo {
  /** A picture in public/ or a full address. */
  src: string;
  /** What the picture shows. Not visible: screen readers read it out. */
  alt: string;
  /** Tile size. Leave it out for a normal square tile. */
  size?: 'big' | 'wide' | 'tall';
}

const pexels = (id: string, file = `pexels-photo-${id}`) =>
  `https://images.pexels.com/photos/${id}/${file}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

// Stock pictures, until the board has photos of its own.
const PHOTOS: Photo[] = [
  { src: pexels('863988'), alt: 'Swimmer crossing a pool, seen from above', size: 'big' },
  { src: pexels('163452', 'basketball-dunk-blue-game-163452'), alt: 'Player jumping towards a basketball hoop', size: 'tall' },
  { src: pexels('1190298'), alt: 'Crowd with raised hands watching fireworks at a concert' },
  { src: pexels('209969'), alt: 'Athlete stretching on a gym floor' },
  { src: pexels('1181533'), alt: 'Two women writing on a glass board' },
  { src: pexels('114296'), alt: 'Football on a grass pitch at sunset', size: 'wide' },
  { src: pexels('1181396'), alt: 'People meeting around a long table' },
];

const SIZES = { big: 'col-span-2 row-span-2', wide: 'col-span-2', tall: 'row-span-2' };

const Gallery = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState<Photo | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">{t('Gallery')}</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[10rem] md:auto-rows-[13rem] lg:auto-rows-[17rem] gap-2 sm:gap-4">
          {PHOTOS.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpen(photo)}
              className={`group overflow-hidden rounded-lg bg-gray-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500 ${photo.size ? SIZES[photo.size] : ''}`}
            >
              <img
                src={photo.src}
                alt={t(photo.alt)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <dialog
          ref={dialog}
          aria-label={t('Photo')}
          onClose={() => setOpen(null)}
          onClick={() => dialog.current?.close()}
          className="bg-transparent p-0 m-auto max-w-[95vw] max-h-[90vh] backdrop:bg-black/80"
        >
          <img src={open.src} alt={t(open.alt)} className="max-w-[95vw] max-h-[90vh] rounded-lg" />
          <button
            type="button"
            aria-label={t('Close photo')}
            className="absolute top-2 right-2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </dialog>
      )}
    </div>
  );
};

export default Gallery;
