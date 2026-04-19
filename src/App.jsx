import React, { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from './contexts/AppContext.jsx'
import Login from './pages/Login.jsx'
import Onboarding from './pages/Onboarding.jsx'
import Home from './pages/Home.jsx'
import Matchs from './pages/Matchs.jsx'
import MatchDetail from './pages/MatchDetail.jsx'
import Tennis from './pages/Tennis.jsx'
import PlayerDetail from './pages/PlayerDetail.jsx'
import TournamentDetail from './pages/TournamentDetail.jsx'
import Stats from './pages/Stats.jsx'
import AddBet from './pages/AddBet.jsx'
import Settings from './pages/Settings.jsx'
import Notifications from './pages/Notifications.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const { isAuth, user } = useApp()
  const location = useLocation()
  const navigate = useNavigate()

  // Force la page d'accueil (Insights) quand l'utilisateur vient de se connecter
  // ou de finir l'onboarding — évite de retomber sur /add-bet depuis une session précédente
  const prevAuthRef = useRef(isAuth)
  const prevOnboardingRef = useRef(user?.onboardingDone)

  useEffect(() => {
    const wasAuth = prevAuthRef.current
    const isOnboardingDone = user?.onboardingDone
    const wasOnboardingDone = prevOnboardingRef.current

    // Transition : login frais (non auth → auth avec onboarding déjà fait)
    if (!wasAuth && isAuth && isOnboardingDone) {
      navigate('/', { replace: true })
    }
    // Transition : onboarding fraîchement terminé
    if (isAuth && !wasOnboardingDone && isOnboardingDone) {
      navigate('/', { replace: true })
    }

    prevAuthRef.current = isAuth
    prevOnboardingRef.current = isOnboardingDone
  }, [isAuth, user?.onboardingDone, navigate])

  if (!isAuth) return <Login />
  if (!user.onboardingDone) return <Onboarding />

  const hideNav = location.pathname === '/add-bet'

  return (
    <div className="min-h-screen" style={{ background: 'var(--ink-900)' }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/matchs" element={<Matchs />} />
        <Route path="/matchs/:id" element={<MatchDetail />} />
        <Route path="/tennis" element={<Tennis />} />
        <Route path="/players" element={<Tennis />} />
        <Route path="/players/:name" element={<PlayerDetail />} />
        <Route path="/tournaments" element={<Tennis />} />
        <Route path="/tournaments/:id" element={<TournamentDetail />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/add-bet" element={<AddBet />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  )
}
