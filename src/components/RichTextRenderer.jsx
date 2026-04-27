import { PortableText } from '@portabletext/react';
import { urlFor } from '../lib/sanity';

/**
 * Custom portable text components that map Sanity block types
 * to beautifully styled HTML elements using Tailwind CSS.
 */
const components = {
  // ------------------------------------------------------------------
  // Block types (paragraph, headings, blockquote, etc.)
  // ------------------------------------------------------------------
  block: {
    normal: ({ children }) => (
      <p className="text-slate-700 leading-[1.9] mb-6 text-[1.0625rem]">{children}</p>
    ),
    h2: ({ children, value }) => (
      <h2
        id={slugify(value)}
        className="font-heading font-bold text-3xl text-slate-900 mt-12 mb-5 leading-tight scroll-mt-24"
      >
        {children}
      </h2>
    ),
    h3: ({ children, value }) => (
      <h3
        id={slugify(value)}
        className="font-heading font-bold text-2xl text-slate-800 mt-10 mb-4 leading-snug scroll-mt-24"
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-heading font-bold text-xl text-slate-800 mt-8 mb-3 leading-snug">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 pl-6 border-l-4 border-[#D4AF37] bg-[#D4AF37]/5 py-4 pr-4 rounded-r-xl italic text-slate-600 text-lg leading-relaxed">
        {children}
      </blockquote>
    ),
  },

  // ------------------------------------------------------------------
  // List types
  // ------------------------------------------------------------------
  list: {
    bullet: ({ children }) => (
      <ul className="list-none mb-6 space-y-2 pl-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal mb-6 space-y-2 pl-6 text-slate-700">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-2 text-slate-700 text-[1.0625rem] leading-[1.8]">
        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] flex-shrink-0" />
        <span>{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="text-slate-700 text-[1.0625rem] leading-[1.8] pl-1">{children}</li>
    ),
  },

  // ------------------------------------------------------------------
  // Inline marks (bold, italic, links, code)
  // ------------------------------------------------------------------
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-slate-900">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-slate-700">{children}</em>
    ),
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-sm font-mono">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="text-teal-600 underline underline-offset-2 hover:text-teal-700 transition-colors"
      >
        {children}
      </a>
    ),
  },

  // ------------------------------------------------------------------
  // Custom block types (inline images)
  // ------------------------------------------------------------------
  types: {
    image: ({ value }) => {
      const src = urlFor(value).width(900).auto('format').url();
      return (
        <figure className="my-10">
          <img
            src={src}
            alt={value.alt || ''}
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl shadow-md"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center text-sm text-slate-400 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    code: ({ value }) => (
      <pre className="my-8 overflow-x-auto rounded-2xl bg-slate-900 p-6 text-sm leading-relaxed">
        <code className="text-green-400 font-mono">{value.code}</code>
      </pre>
    ),
    videoFile: ({ value }) => {
      if (!value?.asset?.url) return null;
      return (
        <figure className="my-10">
          <video
            src={value.asset.url}
            controls
            className="w-full rounded-2xl shadow-md aspect-video bg-black"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center text-sm text-slate-400 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    youtube: ({ value }) => {
      if (!value?.url) return null;
      // Simple regex to get video ID – can be improved
      const id = value.url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
      if (!id) return <p className="text-sm text-red-500">Invalid YouTube URL</p>;
      return (
        <div className="my-10 aspect-video rounded-2xl overflow-hidden shadow-md">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${id}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    },
  },
};

/**
 * Generate a URL-safe anchor id from a portable-text block value.
 * Used for heading anchor links.
 */
function slugify(block) {
  const children = Array.isArray(block?.children) ? block.children : [];
  const text = children.map((c) => c.text || '').join('') || '';
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .slice(0, 80);
}

/**
 * RichTextRenderer – renders Sanity portable text as styled React elements.
 *
 * Props:
 *   content – the portable text array from Sanity (post.content)
 */
export default function RichTextRenderer({ content }) {
  if (!content) return null;
  return (
    <div className="blog-content max-w-none">
      <PortableText value={content} components={components} />
    </div>
  );
}
