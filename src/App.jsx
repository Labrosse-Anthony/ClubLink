import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import FeedPage from './pages/FeedPage.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import NewPostPage from './pages/NewPostPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupClubPage from './pages/SignupClubPage.jsx'
import SignupMemberPage from './pages/SignupMemberPage.jsx'
import JoinClubPage from './pages/JoinClubPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import AdminGroupsPage from './pages/AdminGroupsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/fil" element={<FeedPage />} />
        <Route path="/calendrier" element={<CalendarPage />} />
        <Route path="/annonces/nouvelle" element={<NewPostPage />} />
        <Route path="/connexion" element={<LoginPage />} />
        <Route path="/inscription/club" element={<SignupClubPage />} />
        <Route path="/inscription/membre" element={<SignupMemberPage />} />
        <Route path="/rejoindre" element={<JoinClubPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/groupes" element={<AdminGroupsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App