import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * Pagination – previous / next + numbered page buttons.
 *
 * Props:
 *   currentPage  – 1-indexed current page number
 *   totalPages   – total number of pages
 *   onPageChange – (page: number) => void
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // Build visible page numbers: always show first, last, current ± 1
  const pages = buildPageRange(currentPage, totalPages);

  return (
    <nav aria-label="Blog pagination" className="flex items-center justify-center gap-2 flex-wrap">
      {/* Previous */}
      <PageButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </PageButton>

      {/* Page numbers */}
      {pages.map((p, idx) =>
        p === '…' ? (
          <span key={`ellipsis-${idx}`} className="px-3 py-2 text-slate-400 text-sm select-none">
            …
          </span>
        ) : (
          <PageButton
            key={p}
            onClick={() => onPageChange(p)}
            active={p === currentPage}
            aria-label={`Page ${p}`}
            aria-current={p === currentPage ? 'page' : undefined}
          >
            {p}
          </PageButton>
        )
      )}

      {/* Next */}
      <PageButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </PageButton>
    </nav>
  );
}

/** Reusable page button */
function PageButton({ children, onClick, disabled, active, ...rest }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      {...rest}
      className={`flex items-center justify-center min-w-[40px] h-10 px-3 rounded-lg text-sm font-semibold
        transition-all duration-200 border
        ${active
          ? 'bg-[#D4AF37] text-white border-[#D4AF37] shadow-md'
          : disabled
          ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
          : 'bg-white text-slate-600 border-slate-200 hover:border-[#D4AF37] hover:text-[#D4AF37]'
        }`}
    >
      {children}
    </button>
  );
}

/**
 * Build a compact page range with ellipsis:
 * [1] … [4] [5] [6] … [10]
 */
function buildPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = Array.from(pages).filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  const result = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push('…');
    result.push(sorted[i]);
  }
  return result;
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};
