import { NavLink, Outlet } from 'react-router-dom'
import {
  CalendarDays,
  House,
  LayoutDashboard,
  Newspaper,
  SquarePen,
} from 'lucide-react'
import './Layout.css'

const tabs = [
  { to: '/', label: 'Accueil', icon: House, end: true },
  { to: '/fil', label: 'Actualités', icon: Newspaper },
  { to: '/calendrier', label: 'Calendrier', icon: CalendarDays },
  { to: '/annonces/nouvelle', label: 'Publier', icon: SquarePen },
  { to: '/admin', label: 'Gestion', icon: LayoutDashboard },
]

function Layout() {
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>

      <header className="banner">
        <div className="banner__content">
          <p className="banner__app">ClubLink</p>
          <div className="banner__club">
            <div className="banner__logo" aria-hidden="true">
              CD
            </div>
            <div>
              <p className="banner__name">Club Démo</p>
              <p className="banner__sport">Tennis · Padel</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="tabbar" aria-label="Navigation principale">
        <ul className="tabbar__list">
          {tabs.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className="tab">
                <span className="tab__icon">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <span className="tab__label">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main id="contenu" className="app layout__main">
        <Outlet />
      </main>
    </>
  )
}

export default Layout