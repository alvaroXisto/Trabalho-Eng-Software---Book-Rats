export default function FormField({
  label,
  type = 'text',
  name,
  value,
  onChange,
  error,
  maxLength,
  autoComplete,
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-dark">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`rounded-md border bg-white px-3 py-2 text-sm text-dark outline-none transition-colors focus:border-flame ${
          error ? 'border-flame' : 'border-dark/15'
        }`}
      />
      {error && (
        <span id={`${name}-error`} className="text-xs font-medium text-flame">
          {error}
        </span>
      )}
    </div>
  )
}
