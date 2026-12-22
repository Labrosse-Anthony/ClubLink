import { useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import CheckboxField from '../components/CheckboxField.jsx'
import FormField from '../components/FormField.jsx'
import PostCard from '../components/PostCard.jsx'
import { groups } from '../data/groups.js'

function NewPostPage() {
  const [publishedPost, setPublishedPost] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const target = data.get('target')

    setPublishedPost({
      id: Date.now(),
      title: data.get('title'),
      content: data.get('content'),
      author: 'Sophie, administratrice',
      date: new Date().toISOString().slice(0, 10),
      groupId: target === 'club' ? null : target,
      important: data.get('important') === 'on',
    })

    form.reset()
  }

  return (
    <>
      <h1>Nouvelle annonce</h1>

      <Card as="section">
        <form onSubmit={handleSubmit}>
          <FormField
            label="Destinataires"
            hint="Tout le club, ou un seul groupe"
            as="select"
            name="target"
            required
          >
            <option value="club">Tout le club (vie du club)</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </FormField>

          <FormField
            label="Titre"
            name="title"
            maxLength={80}
            hint="80 caractères maximum"
            required
          />

          <FormField
            label="Message"
            as="textarea"
            name="content"
            rows="5"
            required
          />

          <CheckboxField
            label="Marquer comme important"
            hint="Un badge « Important » s'affichera sur l'annonce."
            name="important"
          />

          <Button type="submit">Publier l'annonce</Button>
        </form>
      </Card>

      {publishedPost && (
        <section aria-labelledby="preview-title">
          <h2 id="preview-title">Aperçu de l'annonce</h2>
          <p role="status">
            Simulation : l'annonce n'est pas encore enregistrée. Elle le sera
            quand on branchera la base de données.
          </p>
          <PostCard post={publishedPost} />
        </section>
      )}
    </>
  )
}

export default NewPostPage