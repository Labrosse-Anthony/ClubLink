import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'

function JoinClubPage() {

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <>
      <h1>Rejoindre un club</h1>
      <p>
        Entre le code d'invitation que ton club t'a envoyé pour accéder à son
        espace.
      </p>

      <Card as="section">
        <form onSubmit={handleSubmit}>
          <FormField
            label="Code d'invitation"
            hint="Par exemple : TENNIS-4F2K"
            name="inviteCode"
            autoComplete="off"
            autoCapitalize="characters"
            required
          />
          <Button type="submit">Rejoindre mon club</Button>
        </form>
      </Card>

      <p>
        Pas encore de compte ?{' '}
        <Link to="/inscription/membre">Créer mon compte</Link>. Déjà inscrit ?{' '}
        <Link to="/connexion">Se connecter</Link>.
      </p>
    </>
  )
}

export default JoinClubPage