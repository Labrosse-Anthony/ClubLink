import PostCard from '../components/PostCard.jsx'
import { currentUser } from '../data/currentUser.js'
import { groups } from '../data/groups.js'
import { posts } from '../data/posts.js'
import './FeedPage.css'

function FeedPage() {

  const visiblePosts = posts.filter(
    (post) => post.groupId === null || currentUser.groupIds.includes(post.groupId),
  )

  const sortedPosts = [...visiblePosts].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  )

  const myGroupNames = groups
    .filter((group) => currentUser.groupIds.includes(group.id))
    .map((group) => group.name)

  return (
    <>
      <h1>Fil d'actualité</h1>
      <p>
        Tes groupes : {myGroupNames.join(', ')}. Tu vois aussi les annonces de
        la vie du club.
      </p>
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