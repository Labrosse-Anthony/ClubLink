import './Card.css'

function Card({ as: Tag = 'article', children }) {
  return <Tag className="card">{children}</Tag>
}

export default Card