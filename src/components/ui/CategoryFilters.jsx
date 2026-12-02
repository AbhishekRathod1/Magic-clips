export default function CategoryFilters({ categories, selected, onChange, label, className = '' }) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {categories.map((category) => <button
        key={category}
        type="button"
        aria-pressed={selected === category}
        onClick={() => onChange(category)}
        className={`min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 sm:px-5 ${selected === category ? 'border-primary bg-primary text-white shadow-button' : 'border-line bg-white text-muted hover:border-primary/50 hover:text-violet'}`}
      >{category}</button>)}
    </div>
  );
}
