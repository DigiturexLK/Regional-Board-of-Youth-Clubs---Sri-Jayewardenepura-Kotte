import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../language';

interface Photo {
  /** A picture in public/. */
  src: string;
  /** What the picture shows. Not visible: screen readers read it out. */
  alt: string;
  /** Tile size. Leave it out for a normal square tile. */
  size?: 'big' | 'wide' | 'tall';
  /** Keep the left side when the tile trims the picture, so nobody's face is cut. */
  keepLeft?: boolean;
}

const PHOTOS: Photo[] = [
  { src: '/gallery/group-selfie.jpg', alt: 'Ten young people smiling for a group selfie on a sunny street, some in blue hair nets', size: 'big' },
  { src: '/gallery/sharing-drinks.jpg', alt: 'Young man handing out drinks in colourful cups from a tray', size: 'tall', keepLeft: true },
  { src: '/gallery/service.jpg', alt: 'Young people, many in red shirts, standing together at a service' },
  { src: '/gallery/evening-selfie.jpg', alt: 'Five friends, most in red shirts, smiling for a selfie in the evening' },
  { src: '/gallery/outdoor-group.jpg', alt: 'Large group in blazers and sports shirts smiling for a selfie on a tree-lined path', size: 'big' },
  { src: '/gallery/indoor-group.jpg', alt: 'Group photo in a hall, with seven people seated and nine standing behind them', size: 'big' },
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

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[33vw] md:auto-rows-[16.5vw] xl:auto-rows-[13.75rem] gap-2 sm:gap-4">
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
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${photo.keepLeft ? 'object-left' : ''}`}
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
