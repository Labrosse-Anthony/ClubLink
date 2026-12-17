import { NavLink, Outlet } from 'react-router-dom'
import './Layout.css'

function Layout() {
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>

      <header className="header">
        <p className="header__logo">ClubLink</p>
        <nav aria-label="Navigation principale">
          <ul className="nav">
            <li>
              <NavLink to="/" end>Accueil</NavLink>
            </li>
            <li>
              <NavLink to="/fil">Fil d'actualité</NavLink>
            </li>
            <li>
              <NavLink to="/calendrier">Calendrier</NavLink>
            </li>
            <li>
              <NavLink to="/annonces/nouvelle">Nouvelle annonce</NavLink>
            </li>
            <li>
              <NavLink to="/admin">Administration</NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main id="contenu" className="app">
        <Outlet />
      </main>
    </>
  )
}

export default Layout