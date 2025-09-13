import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Target, Heart, Zap } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import AIRecommendationWidget from '../components/AIRecommendationWidget'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const { state } = useAppContext()
  const navigate = useNavigate()

  // Redirect to onboarding if user hasn't completed it
  useEffect(() => {
    if (!state.onboardingComplete && !state.profile) {
      navigate('/onboarding')
    }
  }, [state.onboardingComplete, state.profile, navigate])

  const featuredProducts = state.products.slice(0, 2)

  const stats = [
    { icon: Target, label: 'Goals Tracked', value: state.profile?.healthGoals?.length || 0 },
    { icon: Heart, label: 'Health Score', value: '8.5/10' },
    { icon: Zap, label: 'Energy Level', value: '+25%' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-surface">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-surface/20 rounded-lg flex items-center justify-center">
            <Sparkles size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {state.user?.name || 'Wellness Explorer'}!
            </h1>
            <p className="opacity-90">Your personalized nutrition journey continues</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <Icon className="mx-auto mb-2 opacity-80" size={20} />
                <div className="text-lg font-bold">{stat.value}</div>
                <div className="text-xs opacity-80">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* AI Recommendations */}
      <AIRecommendationWidget />

      {/* Featured Products */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Featured This Week</h2>
          <button 
            onClick={() => navigate('/discover')}
            className="text-primary font-medium hover:underline"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.productId} 
              product={product}
              onAddToCart={(product) => console.log('Added to cart:', product)}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => navigate('/discover')}
          className="bg-surface p-4 rounded-lg shadow-card text-center hover:shadow-lg transition-shadow"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
            <Sparkles className="text-primary" size={20} />
          </div>
          <p className="font-medium text-sm">Discover</p>
        </button>
        
        <button
          onClick={() => navigate('/subscription')}
          className="bg-surface p-4 rounded-lg shadow-card text-center hover:shadow-lg transition-shadow"
        >
          <div className="w-10 h-10 bg-accent/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
            <Target className="text-accent" size={20} />
          </div>
          <p className="font-medium text-sm">Subscription</p>
        </button>
        
        <button
          onClick={() => navigate('/profile')}
          className="bg-surface p-4 rounded-lg shadow-card text-center hover:shadow-lg transition-shadow"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
            <Heart className="text-primary" size={20} />
          </div>
          <p className="font-medium text-sm">Profile</p>
        </button>
        
        <button className="bg-surface p-4 rounded-lg shadow-card text-center hover:shadow-lg transition-shadow">
          <div className="w-10 h-10 bg-accent/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
            <Zap className="text-accent" size={20} />
          </div>
          <p className="font-medium text-sm">Progress</p>
        </button>
      </div>

      {/* Subscription Prompt */}
      {!state.subscription && (
        <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Start Your Subscription</h3>
          <p className="text-gray-600 mb-4">
            Get personalized blends delivered weekly, tailored to your wellness goals.
          </p>
          <button
            onClick={() => navigate('/subscription')}
            className="bg-primary text-surface px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Choose Your Plan
          </button>
        </div>
      )}
    </div>
  )
}

export default Home