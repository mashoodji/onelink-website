import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// ---------------------------------------------------------------------------
// Sanity client – reads credentials from Vite environment variables
// ---------------------------------------------------------------------------
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET,
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-03-25',
  // Use CDN in production for faster reads
  useCdn: true,
});

// ---------------------------------------------------------------------------
// Image URL builder – converts Sanity image refs to optimised URLs
// ---------------------------------------------------------------------------
const builder = createImageUrlBuilder(sanityClient);

/**
 * Generate a Sanity image URL from an image reference object.
 * Usage: urlFor(post.featuredImage).width(800).url()
 */
export function urlFor(source) {
  return builder.image(source);
}
