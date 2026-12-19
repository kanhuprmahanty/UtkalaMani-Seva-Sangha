/** Generic pill filter. `options` = ids, labels come from `labelFor(id)`. */
export default function FilterChips({ options, value, onChange, labelFor, ariaLabel }) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap justify-center gap-2">
      {options.map((id) => {
        const active = value === id
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition ${
              active ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-ink hover:border-navy hover:text-navy'
            }`}
          >
            {labelFor(id)}
          </button>
        )
      })}
    </div>
  )
}
