import React, { useState } from 'react'
import { Package, Calendar, CreditCard, Pause, Play, X } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const SubscriptionManager = ({ variant = 'active' }) => {
  const { state, setSubscription } = useAppContext()
  const [selectedPlan, setSelectedPlan] = useState('personalized')

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic Discovery',
      price: 5,
      frequency: 'monthly',
      features: [
        'Access to product catalog',
        'Basic dietary filtering',
        'Monthly wellness tips'
      ]
    },
    {
      id: 'personalized',
      name: 'Personalized Subscription',
      price: 20,
      frequency: 'weekly',
      features: [
        'AI-powered recommendations',
        'Weekly custom blends',
        'Supplement add-ins',
        'Priority support'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Wellness',
      price: 35,
      frequency: 'weekly',
      features: [
        'Everything in Personalized',
        'Nutrition coaching calls',
        'Custom supplement stacks',
        'Early access to new products'
      ]
    }
  ]

  const currentSubscription = state.subscription || {
    plan: 'personalized',
    status: 'active',
    nextDelivery: '2024-01-15',
    items: ['Green Goddess', 'Tropical Immunity']
  }

  const handlePauseSubscription = () => {
    setSubscription({
      ...currentSubscription,
      status: 'paused'
    })
  }

  const handleResumeSubscription = () => {
    setSubscription({
      ...currentSubscription,
      status: 'active'
    })
  }

  const handleCancelSubscription = () => {
    setSubscription(null)
  }

  const handleUpgrade = (planId) => {
    setSubscription({
      ...currentSubscription,
      plan: planId
    })
  }

  if (variant === 'paused') {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Pause className="text-yellow-600" size={24} />
          <h3 className="text-lg font-semibold text-yellow-800">Subscription Paused</h3>
        </div>
        <p className="text-yellow-700 mb-4">
          Your subscription is currently paused. You can resume it anytime.
        </p>
        <div className="flex space-x-3">
          <button
            onClick={handleResumeSubscription}
            className="bg-primary text-surface px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center space-x-2"
          >
            <Play size={16} />
            <span>Resume Subscription</span>
          </button>
          <button
            onClick={handleCancelSubscription}
            className="bg-red-600 text-surface px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            Cancel Permanently
          </button>
        </div>
      </div>
    )
  }

  if (!state.subscription) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text mb-2">Choose Your Plan</h2>
          <p className="text-gray-600">Start your personalized wellness journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-surface rounded-lg shadow-card p-6 border-2 transition-colors ${
                plan.popular 
                  ? 'border-primary ring-2 ring-primary/20' 
                  : 'border-gray-200 hover:border-primary/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-surface px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-text mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-primary">
                  ${plan.price}
                  <span className="text-sm text-gray-600 font-normal">/{plan.frequency}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(plan.id)}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  plan.popular
                    ? 'bg-primary text-surface hover:bg-primary/90'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Package className="text-primary" size={24} />
            <div>
              <h3 className="text-lg font-semibold">Current Subscription</h3>
              <p className="text-sm text-gray-600">
                {subscriptionPlans.find(p => p.id === currentSubscription.plan)?.name}
              </p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentSubscription.status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {currentSubscription.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <Calendar className="mx-auto text-gray-500 mb-2" size={20} />
            <p className="text-sm text-gray-600">Next Delivery</p>
            <p className="font-semibold">{currentSubscription.nextDelivery}</p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <Package className="mx-auto text-gray-500 mb-2" size={20} />
            <p className="text-sm text-gray-600">Items</p>
            <p className="font-semibold">{currentSubscription.items.length}</p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <CreditCard className="mx-auto text-gray-500 mb-2" size={20} />
            <p className="text-sm text-gray-600">Weekly Cost</p>
            <p className="font-semibold">
              ${subscriptionPlans.find(p => p.id === currentSubscription.plan)?.price}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handlePauseSubscription}
            className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg font-medium hover:bg-yellow-200 transition-colors flex items-center space-x-2"
          >
            <Pause size={16} />
            <span>Pause</span>
          </button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            Modify Items
          </button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            Change Delivery
          </button>
          <button
            onClick={handleCancelSubscription}
            className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition-colors flex items-center space-x-2"
          >
            <X size={16} />
            <span>Cancel</span>
          </button>
        </div>
      </div>

      {/* Upgrade Options */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold mb-4">Upgrade Your Plan</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subscriptionPlans
            .filter(plan => plan.id !== currentSubscription.plan)
            .map((plan) => (
              <div key={plan.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">{plan.name}</h4>
                    <p className="text-2xl font-bold text-primary">
                      ${plan.price}
                      <span className="text-sm text-gray-600 font-normal">/{plan.frequency}</span>
                    </p>
                  </div>
                </div>
                <ul className="space-y-1 mb-4">
                  {plan.features.slice(0, 2).map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600">• {feature}</li>
                  ))}
                </ul>
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  className="w-full bg-primary text-surface py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Upgrade
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default SubscriptionManager