import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

import { useBlogPosts, useBlogCategories } from '../hooks/useBlogData';
import BlogCard from '../components/BlogCard';
import CategoryFilter from '../components/CategoryFilter';
import BlogSearch from '../components/BlogSearch';
import Pagination from '../components/Pagination';
import LoadingSkeleton from '../components/LoadingSkeleton';

const PER_PAGE = 9;

export default function Blog() {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Reset to page 1 whenever filters change
  const handleCategory = useCallback((cat) => { setCategory(cat); setPage(1); }, []);
  const handleSearch = useCallback((term) => { setSearch(term); setPage(1); }, []);

  const { data, isLoading, isError } = useBlogPosts({ category, search, page, perPage: PER_PAGE });
  const { data: categories = [] } = useBlogCategories();

  const posts = data?.posts || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <Helmet>
        <title>Blog & Resources | One Link Attestation</title>
        <meta
          name="description"
          content="Expert guides on document attestation, Mosadaqa, UAE Wafid, HEC/IBCC, Apostille services, and everything you need for Gulf visas from Pakistan."
        />
      </Helmet>

      {/* ── Hero ── */}
      <div className="container mx-auto px-4 text-center mb-16 max-w-3xl">
        <div className="section-label justify-center">
          <span className="w-6 h-px bg-teal-600" />
          Knowledge Hub
        </div>
        <h1 className="text-5xl md:text-7xl font-heading font-bold text-slate-900 mb-6">
          Expert Insights<br />
          <span className="text-teal-600">&amp; Guides.</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium leading-relaxed">
          Deep dives into the world of international document legalization,
          straight from our seasoned consultants.
        </p>
      </div>

      <div className="container mx-auto px-4">
        {/* ── Filters bar ── */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-10">
          <div className="flex-1 w-full">
            <CategoryFilter
              categories={categories}
              selected={category}
              onSelect={handleCategory}
            />
          </div>
          <div className="w-full md:max-w-xs">
            <BlogSearch
              onSearch={handleSearch}
              resultCount={search ? total : undefined}
            />
          </div>
        </div>

        {/* ── Grid ── */}
        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : isError ? (
          <ErrorState />
        ) : posts.length === 0 ? (
          <EmptyState search={search} category={category} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        )}

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />
          </div>
        )}

        {/* ── Floating CTA ── */}
        <div className="mt-20 bg-slate-900 rounded-[3rem] p-12 md:p-16 text-center text-white relative overflow-hidden">
          <BookOpen className="absolute -top-10 -right-10 w-48 h-48 opacity-5 -rotate-12" />
          <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6">Need a custom guide?</h3>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto mb-10 font-medium leading-relaxed">
            Our experts answer complicated attestation queries daily. Reach out for a personal consultation.
          </p>
          <Link to="/contact" className="btn-secondary px-10 py-5">
            Talk to a Consultant
          </Link>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ search, category }) {
  return (
    <div className="text-center py-24">
      <div className="text-6xl mb-4">📭</div>
      <h3 className="font-heading font-bold text-2xl text-slate-700 mb-2">No articles found</h3>
      <p className="text-slate-400">
        {search
          ? `No results for "${search}". Try a different keyword.`
          : category
          ? 'No posts in this category yet. Check back soon!'
          : 'No blog posts published yet. Check back soon!'}
      </p>
    </div>
  );
}

function ErrorState() {
  return (
    <div className="text-center py-24">
      <div className="text-6xl mb-4">⚠️</div>
      <h3 className="font-heading font-bold text-2xl text-slate-700 mb-2">
        Unable to load articles
      </h3>
      <p className="text-slate-400">
        Please check your connection and try refreshing the page.
      </p>
    </div>
  );
}
