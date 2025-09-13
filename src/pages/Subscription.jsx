import React from 'react'
import { useAppContext } from '../context/AppContext'
import SubscriptionManager from '../components/SubscriptionManager'

const Subscription = () => {
  const { state } = useAppContext()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text mb-2">Subscription Management</h1>
        <p className="text-gray-600">
          {state.subscription 
            ? 'Manage your personalized wellness subscription'
            : 'Start your personalized wellness journey'
          }
        </p>
      </div>

      {/* Subscription Manager */}
      <SubscriptionManager 
        variant={state.subscription?.status === 'paused' ? 'paused' : 'active'}
      />

      {/* Additional Info */}
      {state.subscription && (
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">How It Works</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-2">AI Analysis</h4>
              <p className="text-sm text-gray-600">
                Our AI analyzes your profile and goals to create personalized recommendations
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-2">Custom Blending</h4>
              <p className="text-sm text-gray-600">
                Fresh ingredients are carefully selected and blended for your specific needs
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <span className="text-primary font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-2">Delivered Fresh</h4>
              <p className="text-sm text-gray-600">
                Your personalized blends arrive fresh at your door on your chosen schedule
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Subscription