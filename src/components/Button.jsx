import { Link } from 'react-router-dom'
import './Button.css'

function Button({ variant = 'primary', type = 'button', to, children, ...props }) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  )
}

export default Button