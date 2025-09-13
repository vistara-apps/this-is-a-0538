import React, { useState } from 'react'
import { User, Settings, Bell, Shield, LogOut } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import UserProfileForm from '../components/UserProfileForm'

const Profile = () => {
  const { state, setUser } = useAppContext()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'settings', name: 'Settings', icon: Settings },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
  ]

  const handleLogout = () => {
    setUser(null)
    // In a real app, clear auth tokens and redirect
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
              <UserProfileForm variant="editable" />
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Account Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Email Address</p>
                  <p className="text-sm text-gray-600">{state.user?.email || 'user@example.com'}</p>
                </div>
                <button className="text-primary font-medium hover:underline">Change</button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Password</p>
                  <p className="text-sm text-gray-600">Last updated 3 months ago</p>
                </div>
                <button className="text-primary font-medium hover:underline">Change</button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
                <button className="bg-primary text-surface px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Notification Preferences</h3>
            
            <div className="space-y-4">
              {[
                { name: 'Delivery Updates', description: 'Get notified about your subscription deliveries' },
                { name: 'New Recommendations', description: 'AI-powered blend suggestions' },
                { name: 'Wellness Tips', description: 'Weekly health and nutrition tips' },
                { name: 'Promotional Offers', description: 'Special deals and discounts' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )

      case 'privacy':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Privacy & Data</h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Data Usage</h4>
                <p className="text-sm text-gray-600 mb-3">
                  We use your profile data to personalize recommendations and improve our AI model.
                </p>
                <button className="text-primary font-medium hover:underline">View Privacy Policy</button>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Export Your Data</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Download a copy of all your personal data and preferences.
                </p>
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                  Request Export
                </button>
              </div>
              
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <h4 className="font-medium text-red-800 mb-2">Delete Account</h4>
                <p className="text-sm text-red-700 mb-3">
                  Permanently delete your account and all associated data.
                </p>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-text">Profile Settings</h1>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-red-600 font-medium hover:underline"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-surface text-xl font-bold">
            {state.user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{state.user?.name || 'User'}</h2>
            <p className="text-gray-600">{state.user?.email || 'user@example.com'}</p>
            <div className="flex space-x-4 mt-2 text-sm text-gray-500">
              <span>Member since Jan 2024</span>
              <span>•</span>
              <span>{state.profile?.healthGoals?.length || 0} health goals</span>
            </div>
          </div>
        </div>

        {/* Progress Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <div className="text-2xl font-bold text-primary">{state.orders?.length || 0}</div>
            <div className="text-sm text-gray-600">Orders</div>
          </div>
          <div className="text-center p-3 bg-accent/5 rounded-lg">
            <div className="text-2xl font-bold text-accent">4.8</div>
            <div className="text-sm text-gray-600">Avg Rating</div>
          </div>
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <div className="text-2xl font-bold text-primary">12</div>
            <div className="text-sm text-gray-600">Favorites</div>
          </div>
          <div className="text-center p-3 bg-accent/5 rounded-lg">
            <div className="text-2xl font-bold text-accent">85%</div>
            <div className="text-sm text-gray-600">Health Score</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Profile