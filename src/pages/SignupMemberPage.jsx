import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'

function SignupMemberPage() {

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <>
      <h1>Créer mon compte</h1>
      <p>
        Pour les parents et les sportifs adultes. Tu rejoins ton club avec un
        code d'invitation.
      </p>

      <form onSubmit={handleSubmit}>
        <Card as="fieldset">
          <legend>Ton compte</legend>
          <FormField label="Je suis" as="select" name="accountType" required>
            <option value="">Choisis une option</option>
            <option value="parent">Parent</option>
            <option value="adult">Sportif adulte</option>
          </FormField>
          <FormField
            label="Prénom et nom"
            name="fullName"
            autoComplete="name"
            required
          />
          <FormField
            label="Adresse e-mail"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
          <FormField
            label="Mot de passe"
            hint="8 caractères minimum"
            type="password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </Card>

        <Card as="fieldset">
          <legend>Ton club</legend>
          <FormField
            label="Code d'invitation (facultatif)"
            hint="Donné par ton club. Tu pourras aussi le saisir plus tard."
            name="inviteCode"
            autoComplete="off"
            autoCapitalize="characters"
          />
        </Card>

        <Button type="submit">Créer mon compte</Button>
      </form>

      <p>
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </>
  )
}

export default SignupMemberPage