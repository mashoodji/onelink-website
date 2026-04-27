import PropTypes from 'prop-types';

/**
 * CategoryFilter – horizontal scrollable pill buttons for category selection.
 *
 * Props:
 *   categories    – [{ slug, label, count }]
 *   selected      – currently active category slug ('' = All)
 *   onSelect      – (slug: string) => void
 */
export default function CategoryFilter({ categories = [], selected = '', onSelect }) {
  const allCount = categories.reduce((sum, c) => sum + c.count, 0);

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center gap-2 min-w-max">
        {/* "All" button */}
        <FilterPill
          label="All"
          count={allCount}
          active={selected === ''}
          onClick={() => onSelect('')}
        />

        {categories.map((cat) => (
          <FilterPill
            key={cat.slug}
            label={cat.label}
            count={cat.count}
            active={selected === cat.slug}
            onClick={() => onSelect(cat.slug)}
          />
        ))}
      </div>
    </div>
  );
}

/** Individual pill button */
function FilterPill({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider
        transition-all duration-200 whitespace-nowrap border
        ${active
          ? 'bg-[#D4AF37] text-white border-[#D4AF37] shadow-md shadow-[#D4AF37]/20'
          : 'bg-white text-slate-500 border-slate-200 hover:border-[#D4AF37] hover:text-[#C5A028]'
        }`}
    >
      {label}
      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold
        ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'}`}>
        {count}
      </span>
    </button>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
    })
  ),
  selected: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
};
