import './Button.css'

function Button({ variant = 'primary', type = 'button', children, ...props }) {
  return (
    <button type={type} className={`button button--${variant}`} {...props}>
      {children}
    </button>
  )
}

export default Button