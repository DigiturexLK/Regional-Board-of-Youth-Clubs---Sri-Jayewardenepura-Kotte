import { useEffect, useRef, useState } from 'react';
import { loadArt } from '../badges/load';
import { BADGE_YEAR } from '../../shared/badges';
import { useLanguage } from '../language';

/** The animated e-badge. Shows a still picture until it is ready, or if it cannot load. */
const AnimatedBadge = () => {
  const { t } = useLanguage();
  const place = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const label = t('E-badge with your name, role and youth club');
  const pauseLabel = t('Pause animation');
  const playLabel = t('Play animation');

  useEffect(() => {
    let badge: { destroy: () => void } | undefined;
    let left = false;
    loadArt()
      .then(({ mountBadge }) => {
        if (left || !place.current) return;
        badge = mountBadge(place.current, { year: String(BADGE_YEAR), label, pauseLabel, playLabel });
        setReady(true);
      })
      .catch((error) => console.error(error));
    return () => {
      left = true;
      badge?.destroy();
      setReady(false);
    };
  }, [label, pauseLabel, playLabel]);

  return (
    <div className="relative max-w-sm mx-auto aspect-square">
      {!ready && <img src="/badges/e-badge.webp" alt={label} width={640} height={640} className="absolute inset-0 w-full h-full" />}
      <div ref={place} />
    </div>
  );
};

export default AnimatedBadge;
