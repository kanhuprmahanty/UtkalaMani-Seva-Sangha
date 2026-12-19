import { useLanguage } from '../../context/LanguageContext'

/**
 * Accessible form controls. `error` is a translation key under validation.*
 * `errorVars` supplies {{placeholders}} for the message.
 */
function Wrapper({ id, label, required, optional, hint, error, errorVars, children }) {
  const { t } = useLanguage()
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-1 text-red-600" aria-hidden="true">*</span>}
        {optional && <span className="ml-1.5 text-xs font-normal text-muted">({t('common.optional')})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {t(`validation.${error}`, errorVars)}
        </p>
      )}
    </div>
  )
}

const describedBy = (id, error, hint) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined)

export function TextField({ id, name = id, label, value, onChange, onBlur, error, errorVars, required, optional, hint, type = 'text', placeholder, autoComplete, inputMode, readOnly, maxLength, min, max }) {
  return (
    <Wrapper {...{ id, label, required, optional, hint, error, errorVars }}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        readOnly={readOnly}
        maxLength={maxLength}
        min={min}
        max={max}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={`input ${error ? 'input-error' : ''} ${readOnly ? 'bg-slate-50 text-muted' : ''}`}
      />
    </Wrapper>
  )
}

export function TextAreaField({ id, name = id, label, value, onChange, onBlur, error, errorVars, required, optional, hint, placeholder, rows = 4 }) {
  return (
    <Wrapper {...{ id, label, required, optional, hint, error, errorVars }}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={`input resize-y ${error ? 'input-error' : ''}`}
      />
    </Wrapper>
  )
}

export function SelectField({ id, name = id, label, value, onChange, onBlur, error, errorVars, required, optional, hint, options, placeholder }) {
  const { t } = useLanguage()
  return (
    <Wrapper {...{ id, label, required, optional, hint, error, errorVars }}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={`input ${error ? 'input-error' : ''}`}
      >
        <option value="">{placeholder || t('common.select')}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrapper>
  )
}

export function CheckboxField({ id, name = id, label, checked, onChange, error }) {
  const { t } = useLanguage()
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-navy"
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {t(`validation.${error}`)}
        </p>
      )}
    </div>
  )
}
