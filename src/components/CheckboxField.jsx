import { useId } from 'react'
import './CheckboxField.css'

function CheckboxField({ label, hint, ...props }) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div className="checkbox">
      <input
        id={id}
        type="checkbox"
        className="checkbox__input"
        aria-describedby={hint ? hintId : undefined}
        {...props}
      />
      <div>
        <label htmlFor={id} className="checkbox__label">
          {label}
        </label>
        {hint && (
          <p id={hintId} className="checkbox__hint">
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}

export default CheckboxField