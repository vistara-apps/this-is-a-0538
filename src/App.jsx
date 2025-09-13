import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Profile from './pages/Profile'
import Subscription from './pages/Subscription'
import Onboarding from './pages/Onboarding'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/" element={<AppShell />}>
            <Route index element={<Home />} />
            <Route path="discover" element={<Discover />} />
            <Route path="profile" element={<Profile />} />
            <Route path="subscription" element={<Subscription />} />
          </Route>
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App