import BlogCard from './BlogCard';
import { useRelatedPosts } from '../hooks/useBlogData';
import PropTypes from 'prop-types';

/**
 * RelatedPosts – shows up to 3 posts from the same category.
 *
 * Props:
 *   categories   – array of categories from the current post
 *   currentSlug  – slug of the current post (excluded from results)
 */
export default function RelatedPosts({ categories = [], currentSlug = '' }) {
  const { data: posts, isLoading } = useRelatedPosts(categories, currentSlug);

  if (isLoading) {
    return (
      <section className="mt-16">
        <h2 className="font-heading font-bold text-3xl text-slate-900 mb-8">Related Posts</h2>
        <div className="flex gap-6 overflow-x-auto pb-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-w-[280px] max-w-sm flex-shrink-0">
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-100">
                <div className="w-full aspect-video shimmer" />
                <div className="p-4 flex flex-col gap-3">
                  <div className="shimmer h-4 w-3/4 rounded" />
                  <div className="shimmer h-4 w-full rounded" />
                  <div className="shimmer h-3 w-1/2 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!posts?.length) return null;

  return (
    <section className="mt-16">
      <h2 className="font-heading font-bold text-3xl text-slate-900 mb-8">Related Posts</h2>

      {/* Horizontal scroll on mobile, 3-col grid on desktop */}
      <div className="flex gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible scrollbar-hide">
        {posts.map((post) => (
          <div key={post._id} className="min-w-[280px] lg:min-w-0 flex-shrink-0 lg:flex-shrink">
            <BlogCard post={post} compact />
          </div>
        ))}
      </div>
    </section>
  );
}

RelatedPosts.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string),
  currentSlug: PropTypes.string,
};
