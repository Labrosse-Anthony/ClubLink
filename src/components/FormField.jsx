import { useId } from 'react'
import './FormField.css'

function FormField({ label, hint, error, as: Control = 'input', children, ...props }) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy =
    [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>

      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}

      <Control
        id={id}
        className="field__control"
        aria-describedby={describedBy}
        aria-invalid={error ? 'true' : undefined}
        {...props}
      >
        {children}
      </Control>

      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField