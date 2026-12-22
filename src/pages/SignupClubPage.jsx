import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'
import { sportFamilies } from '../data/sports.js'

function SignupClubPage() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <>
      <h1>Créer l'espace de mon club</h1>
      <p>
        Tu deviens l'administrateur du club. Tu pourras ensuite inviter tes
        membres.
      </p>

      <form onSubmit={handleSubmit}>
        <Card as="fieldset">
          <legend>Ton club</legend>
          <FormField label="Nom du club" name="clubName" required />
          <FormField
            label="Sport principal"
            hint="Tu pourras ajouter d'autres sports plus tard"
            as="select"
            name="sport"
            required
          >
            <option value="">Choisis un sport</option>
            {sportFamilies.map((family) => (
              <optgroup key={family.id} label={family.name}>
                {family.sports.map((sport) => (
                  <option key={sport.id} value={sport.id}>
                    {sport.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </FormField>
          <FormField
            label="Couleur principale"
            hint="Utilisée dans l'en-tête de l'espace de ton club"
            type="color"
            name="color"
            defaultValue="#1d4ed8"
          />
          <FormField
            label="Logo (facultatif)"
            type="file"
            name="logo"
            accept="image/*"
          />
        </Card>

        <Card as="fieldset">
          <legend>Ton compte administrateur</legend>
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

        <Button type="submit">Créer mon club</Button>
      </form>

      <p>
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </>
  )
}

export default SignupClubPage