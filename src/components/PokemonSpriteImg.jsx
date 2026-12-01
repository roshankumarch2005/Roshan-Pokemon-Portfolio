import { useState } from 'react';
import { getPokemonMedia } from '../data/trainerData';

/**
 * Shared sprite renderer with automatic fallback to static pixel PNG.
 */
export default function PokemonSpriteImg({
  dexId,
  variant = 'animFront',
  alt = 'Pokemon sprite',
  className = '',
}) {
  const media = getPokemonMedia(dexId);
  const primaryUrl = media[variant] || media.animFront;
  const [failedUrl, setFailedUrl] = useState(null);

  const activeSrc = failedUrl === primaryUrl ? media.staticPixel : primaryUrl;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (failedUrl !== primaryUrl) {
          setFailedUrl(primaryUrl);
        }
      }}
      className={`${variant !== 'artwork' ? 'pixel-render object-contain' : 'object-contain'} ${className}`}
    />
  );
}
