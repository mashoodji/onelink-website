import PropTypes from 'prop-types';

/**
 * LoadingSkeleton – shimmer placeholders that mimic BlogCard dimensions.
 *
 * Props:
 *   count – number of skeleton cards to show (default 6)
 */
export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
      {/* Image placeholder – 16:9 */}
      <div className="w-full aspect-video shimmer" />

      <div className="p-6 flex flex-col gap-3">
        {/* Category badge */}
        <div className="shimmer h-5 w-24 rounded-full" />

        {/* Title – 2 lines */}
        <div className="shimmer h-5 w-full rounded-md" />
        <div className="shimmer h-5 w-3/4 rounded-md" />

        {/* Excerpt – 3 lines */}
        <div className="mt-1 shimmer h-3.5 w-full rounded" />
        <div className="shimmer h-3.5 w-full rounded" />
        <div className="shimmer h-3.5 w-2/3 rounded" />

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between">
          <div className="shimmer h-3 w-20 rounded" />
          <div className="shimmer h-3 w-16 rounded" />
        </div>
      </div>
    </div>
  );
}

LoadingSkeleton.propTypes = {
  count: PropTypes.number,
};
