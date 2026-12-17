import PostCard from '../components/PostCard.jsx'
import { posts } from '../data/posts.js'
import './FeedPage.css'

function FeedPage() {
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  )

  return (
    <>
      <h1>Fil d'actualité</h1>
      <ul className="feed">
        {sortedPosts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default FeedPage