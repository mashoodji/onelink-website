import { useState, useRef } from 'react';
import PropTypes from 'prop-types';

/**
 * LazyImage – native-lazy-loaded image with a blurred LQIP placeholder.
 *
 * Props:
 *   src         – full image URL
 *   alt         – alt text (required for accessibility)
 *   lqip        – low-quality image placeholder (base64 data URL from Sanity)
 *   aspectRatio – CSS aspect-ratio value, e.g. "16/9"  (default "16/9")
 *   className   – extra Tailwind classes for the wrapper div
 *   sizes       – <img sizes> attribute for responsive rendering
 */
export default function LazyImage({
  src,
  alt,
  lqip,
  aspectRatio = '16/9',
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${className}`}
      style={{ aspectRatio }}
    >
      {/* Blurred LQIP placeholder shown until the full image loads */}
      {lqip && (
        <img
          src={lqip}
          aria-hidden="true"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover scale-110 transition-opacity duration-500 ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ filter: 'blur(8px)' }}
        />
      )}

      {/* Shimmer placeholder when no lqip is provided */}
      {!lqip && !loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%]" />
      )}

      {/* The actual image */}
      {src && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Fallback icon when no src at all */}
      {!src && !loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-300">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}
    </div>
  );
}

LazyImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string.isRequired,
  lqip: PropTypes.string,
  aspectRatio: PropTypes.string,
  className: PropTypes.string,
  sizes: PropTypes.string,
};
