import { useQuery } from '@tanstack/react-query';
import { sanityClient } from '../lib/sanity';

// ---------------------------------------------------------------------------
// GROQ query helpers
// ---------------------------------------------------------------------------

/** Fields shared by the listing (BlogCard) query */
const POST_CARD_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishDate,
  readTime,
  categories,
  author,
  featured,
  "featuredImage": featuredImage {
    asset->{ _id, url, metadata { dimensions, lqip } },
    alt
  },
  "gallery": gallery[] {
    asset->{ _id, url, metadata { dimensions, lqip } },
    alt
  },
  mainVideo { asset->{ url } },
  videoUrl
`;

// ---------------------------------------------------------------------------
// useBlogPosts – paginated list with optional category filter + search
// ---------------------------------------------------------------------------
/**
 * @param {{ category?: string, search?: string, page?: number, perPage?: number }} filters
 */
export function useBlogPosts(filters = {}) {
  const { category = '', search = '', page = 1, perPage = 9 } = filters;

  const start = (page - 1) * perPage;
  const end = start + perPage;

  // Build conditional GROQ clauses
  const categoryClause = category ? `&& "${category}" in categories` : '';
  const searchClause = search
    ? `&& (title match "*${search}*" || excerpt match "*${search}*")`
    : '';

  const query = `{
    "posts": *[_type == "blogPost" && (status == "published" || !defined(status)) ${categoryClause} ${searchClause}]
      | order(publishDate desc) [${start}...${end}] {
        ${POST_CARD_FIELDS}
      },
    "total": count(*[_type == "blogPost" && (status == "published" || !defined(status)) ${categoryClause} ${searchClause}])
  }`;

  return useQuery({
    queryKey: ['blogPosts', category, search, page, perPage],
    queryFn: () => sanityClient.fetch(query),
    staleTime: 1000 * 60 * 5, // 5 minutes
    placeholderData: (prev) => prev, // keep old data while fetching new page
  });
}

// ---------------------------------------------------------------------------
// useBlogPost – single post by slug (full content)
// ---------------------------------------------------------------------------
/**
 * @param {string} slug
 */
export function useBlogPost(slug) {
  const query = `*[_type == "blogPost" && slug.current == $slug && (status == "published" || !defined(status))][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    content,
    publishDate,
    readTime,
    categories,
    tags,
    author,
    seoMetaTitle,
    seoMetaDescription,
    featured,
    "featuredImage": featuredImage {
      asset->{ _id, url, metadata { dimensions, lqip } },
      alt
    },
    "gallery": gallery[] {
      asset->{ _id, url, metadata { dimensions, lqip } },
      alt
    },
    mainVideo { asset->{ url } },
    videoUrl
  }`;

  return useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => sanityClient.fetch(query, { slug }),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
  });
}

// ---------------------------------------------------------------------------
// useRelatedPosts – 3 posts from the same category, excluding current slug
// ---------------------------------------------------------------------------
/**
 * @param {string[]} categories  – array of category strings from the current post
 * @param {string} currentSlug
 */
export function useRelatedPosts(categories = [], currentSlug = '') {
  // Use the first category for matching
  const category = categories?.[0] || '';

  const query = `*[_type == "blogPost" && (status == "published" || !defined(status))
    && "${category}" in categories
    && slug.current != $currentSlug
  ] | order(publishDate desc) [0...3] {
    ${POST_CARD_FIELDS}
  }`;

  return useQuery({
    queryKey: ['relatedPosts', category, currentSlug],
    queryFn: () => sanityClient.fetch(query, { currentSlug }),
    enabled: Boolean(category && currentSlug),
    staleTime: 1000 * 60 * 5,
  });
}

// ---------------------------------------------------------------------------
// useBlogCategories – all categories with post counts
// ---------------------------------------------------------------------------
export function useBlogCategories() {
  // The blogPost schema stores categories as an array of strings.
  // We aggregate all unique values and count how many posts use each.
  const query = `{
    "categories": array::unique(*[_type == "blogPost" && (status == "published" || !defined(status))].categories[]),
    "counts": *[_type == "blogPost" && (status == "published" || !defined(status))] {
      "cats": categories
    }
  }`;

  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: async () => {
      const data = await sanityClient.fetch(query);
      // Build { slug: count } map from the raw posts
      const countMap = {};
      data.counts.forEach(({ cats }) => {
        (cats || []).forEach((c) => {
          countMap[c] = (countMap[c] || 0) + 1;
        });
      });
      // Map slug → human readable label using the schema options list
      const LABEL_MAP = {
        'uae-attestation': 'UAE Attestation',
        'saudi-arabia-attestation': 'Saudi Arabia Attestation',
        'apostille-services': 'Apostille Services',
        'educational-attestation': 'Educational Attestation',
        'qatar-attestation': 'Qatar Attestation',
        'oman-attestation': 'Oman Attestation',
        'bahrain-attestation': 'Bahrain Attestation',
        'tips-guides': 'Tips & Guides',
      };
      return (data.categories || []).map((slug) => ({
        slug,
        label: LABEL_MAP[slug] || slug,
        count: countMap[slug] || 0,
      }));
    },
    staleTime: 1000 * 60 * 5,
  });
}
