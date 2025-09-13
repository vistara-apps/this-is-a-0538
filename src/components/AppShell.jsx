import React from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Home, Search, User, Package, Menu } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const AppShell = () => {
  const { state } = useAppContext()
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Discover', href: '/discover', icon: Search },
    { name: 'Subscription', href: '/subscription', icon: Package },
    { name: 'Profile', href: '/profile', icon: User },
  ]

  return (
    <div className="flex flex-col min-h-screen max-w-7xl mx-auto">
      {/* Header */}
      <header className="bg-surface shadow-card sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-surface font-bold text-sm">GJ</span>
              </div>
              <h1 className="text-xl font-bold text-text">GlowJuice AI</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-primary text-surface' 
                        : 'text-text hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.name}</span>
                  </NavLink>
                )
              })}
            </nav>

            {/* Mobile menu button */}
            <button className="md:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden bg-surface border-t border-gray-200 sticky bottom-0">
        <div className="flex justify-around py-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-gray-500'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs mt-1">{item.name}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default AppShell