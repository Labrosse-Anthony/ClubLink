import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'

function LoginPage() {

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <>
      <h1>Connexion</h1>
      <Card as="section">
        <form onSubmit={handleSubmit}>
          <FormField
            label="Adresse e-mail"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
          <FormField
            label="Mot de passe"
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
          <Button type="submit">Se connecter</Button>
        </form>
      </Card>
      <p>
        Pas encore de compte ? <Link to="/inscription/membre">Créer mon compte</Link>{' '}
        ou <Link to="/inscription/club">créer l'espace de mon club</Link>.
      </p>
    </>
  )
}

export default LoginPage