import { useState, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * BlogSearch – debounced search input for the blog listing page.
 *
 * Props:
 *   onSearch      – (term: string) => void  called after 300 ms debounce
 *   resultCount   – number of results (shown when actively searching)
 *   placeholder   – input placeholder text
 */
export default function BlogSearch({ onSearch, resultCount, placeholder = 'Search articles…' }) {
  const [value, setValue] = useState('');

  // Debounce: call onSearch 300 ms after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  const handleClear = useCallback(() => {
    setValue('');
    onSearch('');
  }, [onSearch]);

  return (
    <div className="w-full">
      {/* Input wrapper */}
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-4 h-4 text-slate-400 pointer-events-none" />

        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label="Search blog posts"
          className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200 bg-white
            text-sm text-slate-800 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 focus:border-[#D4AF37]
            transition-all duration-200"
        />

        {/* Clear button – only visible when there is a value */}
        {value && (
          <button
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-600
              hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Result count hint */}
      {value && resultCount !== undefined && (
        <p className="mt-2 text-xs text-slate-400 pl-1">
          {resultCount === 0
            ? 'No articles found'
            : `${resultCount} article${resultCount === 1 ? '' : 's'} found`}
        </p>
      )}
    </div>
  );
}

BlogSearch.propTypes = {
  onSearch: PropTypes.func.isRequired,
  resultCount: PropTypes.number,
  placeholder: PropTypes.string,
};
