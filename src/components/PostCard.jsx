import Badge from './Badge.jsx'
import Card from './Card.jsx'
import './PostCard.css'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' })

function PostCard({ post }) {
  return (
    <Card>
      <div className="post__badges">
        {post.important && <Badge variant="important">Important</Badge>}
        <Badge>{post.target}</Badge>
      </div>
      <h2 className="post__title">{post.title}</h2>
      <p className="post__meta">
        {post.author} ·{' '}
        <time dateTime={post.date}>
          {dateFormatter.format(new Date(post.date))}
        </time>
      </p>
      <p>{post.content}</p>
    </Card>
  )
}

export default PostCard