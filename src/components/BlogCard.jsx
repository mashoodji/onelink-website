import { Link } from 'react-router-dom';
import { Clock, Calendar, Tag } from 'lucide-react';
import PropTypes from 'prop-types';
import LazyImage from './LazyImage';
import { urlFor } from '../lib/sanity';

/**
 * Category slug → human-readable label mapping (mirrors blogPost schema)
 */
const CATEGORY_LABELS = {
  'uae-attestation': 'UAE Attestation',
  'saudi-arabia-attestation': 'Saudi Arabia',
  'apostille-services': 'Apostille',
  'educational-attestation': 'Education',
  'qatar-attestation': 'Qatar',
  'oman-attestation': 'Oman',
  'bahrain-attestation': 'Bahrain',
  'tips-guides': 'Tips & Guides',
};

/**
 * Format a Sanity datetime string to "Jan 15, 2025"
 */
function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * BlogCard – displays a blog post summary in the listing grid.
 *
 * Props:
 *   post        – blog post object from Sanity
 *   compact     – if true, renders a smaller card for related posts
 */
export default function BlogCard({ post, compact = false }) {
  if (!post) return null;

  const { title, slug, excerpt, publishDate, readTime, categories, featuredImage } = post;

  const category = categories?.[0] || '';
  const categoryLabel = CATEGORY_LABELS[category] || category;

  // Build optimised image URL from Sanity asset reference
  const imgSrc = featuredImage?.asset
    ? urlFor(featuredImage).width(compact ? 480 : 800).height(compact ? 270 : 450).fit('crop').auto('format').url()
    : null;
  const lqip = featuredImage?.asset?.metadata?.lqip;

  return (
    <Link
      to={`/blog/${slug}`}
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm
        hover:shadow-xl hover:-translate-y-1 transition-all duration-300
        ${compact ? 'min-w-[280px] max-w-sm' : ''}`}
      aria-label={`Read: ${title}`}
    >
      {/* Featured Image */}
      <div className="relative">
        <LazyImage
          src={imgSrc}
          alt={featuredImage?.alt || title}
          lqip={lqip}
          aspectRatio="16/9"
        />
        {(post.mainVideo || post.videoUrl) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-teal-600 fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className={`flex flex-col flex-grow ${compact ? 'p-4' : 'p-6'}`}>
        {/* Category Badge */}
        {categoryLabel && (
          <span className="inline-flex items-center gap-1 mb-3 self-start text-[10px] font-bold uppercase tracking-widest
            px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#C5A028] border border-[#D4AF37]/20">
            <Tag className="w-2.5 h-2.5" />
            {categoryLabel}
          </span>
        )}

        {/* Title – max 2 lines */}
        <h3 className={`font-heading font-bold text-slate-900 leading-snug
          group-hover:text-teal-600 transition-colors
          ${compact ? 'text-base line-clamp-2 mb-2' : 'text-xl line-clamp-2 mb-3'}`}>
          {title}
        </h3>

        {/* Excerpt – max 3 lines */}
        {!compact && excerpt && (
          <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-grow mb-4">
            {excerpt}
          </p>
        )}

        {/* Footer: date + read time */}
        <div className={`flex items-center justify-between text-slate-400
          ${compact ? 'mt-auto pt-2 border-t border-slate-50 text-[10px]' : 'pt-4 border-t border-slate-50 text-xs'}`}>
          <span className="flex items-center gap-1 font-medium">
            <Calendar className="w-3 h-3" />
            {formatDate(publishDate)}
          </span>
          {readTime && (
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3 h-3" />
              {readTime} min read
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    title: PropTypes.string,
    slug: PropTypes.string,
    excerpt: PropTypes.string,
    publishDate: PropTypes.string,
    readTime: PropTypes.number,
    categories: PropTypes.arrayOf(PropTypes.string),
    featuredImage: PropTypes.object,
  }),
  compact: PropTypes.bool,
};
