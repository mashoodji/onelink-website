import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, User, Tag, ArrowLeft, ArrowUp } from 'lucide-react';

import { useBlogPost } from '../hooks/useBlogData';
import { urlFor } from '../lib/sanity';
import RichTextRenderer from '../components/RichTextRenderer';
import SocialShare from '../components/SocialShare';
import RelatedPosts from '../components/RelatedPosts';

// Human-readable category labels (mirrors schema)
const CATEGORY_LABELS = {
  'uae-attestation': 'UAE Attestation',
  'saudi-arabia-attestation': 'Saudi Arabia Attestation',
  'apostille-services': 'Apostille Services',
  'educational-attestation': 'Educational Attestation',
  'qatar-attestation': 'Qatar Attestation',
  'oman-attestation': 'Oman Attestation',
  'bahrain-attestation': 'Bahrain Attestation',
  'tips-guides': 'Tips & Guides',
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ---------------------------------------------------------------------------
// Back-to-top button (visible after scrolling 400px)
// ---------------------------------------------------------------------------
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-8 right-6 z-50 flex items-center justify-center w-11 h-11
        rounded-full bg-[#D4AF37] text-white shadow-xl hover:bg-[#C5A028] transition-all
        hover:-translate-y-1 duration-200"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

// ---------------------------------------------------------------------------
// Loading skeleton for the full post
// ---------------------------------------------------------------------------
function PostSkeleton() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="shimmer h-4 w-40 rounded mb-8" />
        <div className="shimmer h-8 w-3/4 rounded mb-4" />
        <div className="shimmer h-8 w-1/2 rounded mb-8" />
        <div className="shimmer w-full rounded-2xl aspect-video mb-12" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="shimmer h-4 w-full rounded mb-4" />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main BlogPost page
// ---------------------------------------------------------------------------
export default function BlogPost() {
  const { slug } = useParams();
  const { data: post, isLoading, isError } = useBlogPost(slug);

  if (isLoading) return <PostSkeleton />;

  if (isError || !post) {
    return (
      <div className="min-h-screen pt-40 pb-24 flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">📄</div>
        <h1 className="font-heading font-bold text-3xl text-slate-900 mb-3">Post not found</h1>
        <p className="text-slate-400 mb-8">
          This article may have been moved or deleted.
        </p>
        <Link to="/blog" className="btn-primary">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const {
    title,
    excerpt,
    content,
    publishDate,
    readTime,
    categories = [],
    author,
    featuredImage,
    seoMetaTitle,
    seoMetaDescription,
    tags = [],
    gallery = [],
    mainVideo,
    videoUrl = '',
  } = post || {};

  const categorySlug = (categories && categories[0]) || '';
  const categoryLabel = CATEGORY_LABELS[categorySlug] || categorySlug;
  const canonicalUrl = `${window.location.origin}/blog/${slug}`;

  const heroImgSrc = featuredImage?.asset
    ? urlFor(featuredImage).width(1400).height(700).fit('crop').auto('format').url()
    : null;

  // JSON-LD structured data for Google Article schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: seoMetaDescription || excerpt,
    image: heroImgSrc,
    datePublished: publishDate,
    author: { '@type': 'Organization', name: author || 'One Link Team' },
    publisher: {
      '@type': 'Organization',
      name: 'One Link Attestation',
      logo: { '@type': 'ImageObject', url: `${window.location.origin}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  return (
    <>
      {/* ── SEO ── */}
      <Helmet>
        <title>{seoMetaTitle || title} | One Link Attestation</title>
        <meta name="description" content={seoMetaDescription || excerpt} />
        <link rel="canonical" href={canonicalUrl} />
        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={seoMetaTitle || title} />
        <meta property="og:description" content={seoMetaDescription || excerpt} />
        {heroImgSrc && <meta property="og:image" content={heroImgSrc} />}
        <meta property="og:url" content={canonicalUrl} />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoMetaTitle || title} />
        <meta name="twitter:description" content={seoMetaDescription || excerpt} />
        {heroImgSrc && <meta name="twitter:image" content={heroImgSrc} />}
        {/* JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article className="min-h-screen pt-32 pb-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* ── Breadcrumb ── */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-10">
            <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-teal-600 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-slate-600 truncate max-w-[200px]">{title}</span>
          </nav>

          {/* ── Hero header ── */}
          <header className="mb-10">
            {/* Category badge */}
            {categoryLabel && (
              <span className="inline-flex items-center gap-1 mb-5 text-[10px] font-bold uppercase tracking-widest
                px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#C5A028] border border-[#D4AF37]/20">
                <Tag className="w-2.5 h-2.5" />
                {categoryLabel}
              </span>
            )}

            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight mb-6">
              {title}
            </h1>

            {excerpt && (
              <p className="text-xl text-slate-500 leading-relaxed mb-8">{excerpt}</p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400 pb-8 border-b border-slate-100">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" /> {author || 'One Link Team'}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {formatDate(publishDate)}
              </span>
              {readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> {readTime} min read
                </span>
              )}
            </div>
          </header>

          {/* ── Main Video (if provided, replaces featured image area or follows it) ── */}
          {(mainVideo?.asset?.url || videoUrl) ? (
            <div className="mb-12 rounded-2xl overflow-hidden shadow-lg bg-black aspect-video">
              {mainVideo?.asset?.url ? (
                <video src={mainVideo.asset.url} controls className="w-full h-full" />
              ) : (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${(typeof videoUrl === 'string' ? videoUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/) : null)?.[1] || ''}`}
                  title="Main Video"
                  frameBorder="0"
                  allowFullScreen
                  className="w-full h-full"
                />
              )}
            </div>
          ) : heroImgSrc && (
            <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={heroImgSrc}
                alt={featuredImage?.alt || title}
                className="w-full aspect-video object-cover"
                loading="eager"
              />
            </div>
          )}

          {/* ── Rich text content ── */}
          <div className="mb-12">
            <RichTextRenderer content={content} />
          </div>

          {/* ── Image Gallery ── */}
          {gallery?.length > 0 && (
            <div className="mb-12">
              <h3 className="font-heading font-bold text-2xl text-slate-800 mb-6">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map((item, index) => {
                  const imgUrl = urlFor(item).width(600).height(400).fit('crop').auto('format').url();
                  return (
                    <div key={index} className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow aspect-[3/2]">
                      <img
                        src={imgUrl}
                        alt={item.alt || `Gallery image ${index + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Tags ── */}
          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10 pt-6 border-t border-slate-100">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* ── Social Share ── */}
          <div className="py-8 border-t border-b border-slate-100 mb-12">
            <SocialShare url={canonicalUrl} title={title} excerpt={excerpt} />
          </div>

          {/* ── Back to Blog link ── */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to all articles
          </Link>

          {/* ── Related Posts ── */}
          <RelatedPosts categories={categories} currentSlug={slug} />
        </div>
      </article>

      {/* Floating back-to-top */}
      <BackToTop />
    </>
  );
}
