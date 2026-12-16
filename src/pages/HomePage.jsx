import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import './HomePage.css'

function HomePage() {
  return (
    <>
      {/* Présentation */}
      <section className="hero">
        <h1>Toute la vie de ton club, au même endroit</h1>
        <p className="hero__text">
          ClubLink remplace les messages WhatsApp, les e-mails et les affichages
          dispersés. Le club publie, les membres et les parents consultent.
        </p>
        <div className="hero__actions">
          <Button to="/inscription/club">Créer l'espace de mon club</Button>
          <Button to="/inscription/membre" variant="secondary">
            Je suis parent ou sportif
          </Button>
        </div>
        <p>
          Déjà un compte ? <Link to="/connexion">Se connecter</Link>
        </p>
      </section>

      {/* Fonctionnement */}
      <section aria-labelledby="how-title">
        <h2 id="how-title">Comment ça marche</h2>
        <ol className="steps">
          <Card as="li">
            <Badge>Étape 1</Badge>
            <h3>Le club crée son espace</h3>
            <p>
              Nom, logo, couleurs et sport. La personne qui crée le club en
              devient l'administrateur.
            </p>
          </Card>
          <Card as="li">
            <Badge>Étape 2</Badge>
            <h3>Le club invite ses membres</h3>
            <p>
              Par lien ou par code d'invitation, groupe par groupe : U13,
              Loisirs, compétition…
            </p>
          </Card>
          <Card as="li">
            <Badge>Étape 3</Badge>
            <h3>Chacun suit la vie de son club</h3>
            <p>
              Annonces, calendrier et confirmation de présence, directement
              depuis son téléphone.
            </p>
          </Card>
        </ol>
      </section>

      {/* Types de comptes */}
      <section aria-labelledby="accounts-title">
        <h2 id="accounts-title">Deux types de comptes</h2>
        <Card>
          <h3>Compte club</h3>
          <p>Pour les administrateurs et les entraîneurs. Des outils simples pour :</p>
          <ul>
            <li>publier des annonces à tout le club ou à un groupe ;</li>
            <li>gérer les groupes et les invitations ;</li>
            <li>organiser le calendrier et suivre les présences.</li>
          </ul>
        </Card>
        <Card>
          <h3>Compte parent ou sportif adulte</h3>
          <p>Pour les familles et les joueurs. On peut :</p>
          <ul>
            <li>rejoindre son club avec un code d'invitation ;</li>
            <li>lire les annonces de son groupe ;</li>
            <li>confirmer sa présence, ou celle de son enfant.</li>
          </ul>
        </Card>
      </section>

      {/* Confidentialité */}
      <section aria-labelledby="privacy-title">
        <h2 id="privacy-title">Un espace privé pour chaque club</h2>
        <p>
          Les informations d'un club ne sont visibles que par ses membres
          invités. Il n'y a pas d'annuaire public : on entre uniquement avec une
          invitation.
        </p>
        <Button to="/rejoindre" variant="secondary">
          J'ai un code d'invitation
        </Button>
      </section>
    </>
  )
}

export default HomePage