import React, { useState } from 'react'
import { Brain, Sparkles, Zap } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import ProductCard from './ProductCard'

const AIRecommendationWidget = ({ variant = 'suggestBlending' }) => {
  const { state, setRecommendations } = useAppContext()
  const [isGenerating, setIsGenerating] = useState(false)
  const [recommendations, setLocalRecommendations] = useState([])

  // Mock AI recommendation generation
  const generateRecommendations = async () => {
    setIsGenerating(true)
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock AI recommendations based on user profile
    const userGoals = state.profile?.healthGoals || []
    const dietaryRestrictions = state.profile?.dietaryRestrictions || []
    
    let mockRecommendations = []
    
    if (userGoals.includes('energy-boost')) {
      mockRecommendations.push({
        productId: 'ai-1',
        name: "AI Energy Blast",
        description: "Custom blend: Green tea, matcha, banana, spinach, coconut water",
        ingredients: ["green tea", "matcha", "banana", "spinach", "coconut water"],
        nutritionalInfo: { calories: 95, protein: 3, carbs: 20, fiber: 4 },
        dietaryTags: ["vegan", "energy", "ai-recommended"],
        price: 9.99,
        imageUrl: "/api/placeholder/300/300",
        category: "ai-blend",
        aiConfidence: 0.92,
        reason: "Optimized for sustained energy based on your goals"
      })
    }
    
    if (userGoals.includes('immunity')) {
      mockRecommendations.push({
        productId: 'ai-2',
        name: "Immunity Shield",
        description: "AI blend: Elderberry, ginger, turmeric, orange, vitamin C",
        ingredients: ["elderberry", "ginger", "turmeric", "orange", "vitamin C"],
        nutritionalInfo: { calories: 75, protein: 1, carbs: 18, fiber: 3 },
        dietaryTags: ["vegan", "immunity", "ai-recommended"],
        price: 10.99,
        imageUrl: "/api/placeholder/300/300",
        category: "ai-blend",
        aiConfidence: 0.88,
        reason: "Targeted immune support based on your profile"
      })
    }

    if (userGoals.includes('detox')) {
      mockRecommendations.push({
        productId: 'ai-3',
        name: "Detox Optimizer",
        description: "AI blend: Celery, cucumber, lemon, parsley, chlorophyll",
        ingredients: ["celery", "cucumber", "lemon", "parsley", "chlorophyll"],
        nutritionalInfo: { calories: 45, protein: 2, carbs: 10, fiber: 4 },
        dietaryTags: ["vegan", "detox", "ai-recommended"],
        price: 8.99,
        imageUrl: "/api/placeholder/300/300",
        category: "ai-blend",
        aiConfidence: 0.95,
        reason: "Cleansing formula tailored to your detox goals"
      })
    }

    setLocalRecommendations(mockRecommendations)
    setRecommendations(mockRecommendations)
    setIsGenerating(false)
  }

  const handleAddToCart = (product) => {
    console.log('Adding AI recommendation to cart:', product)
    // In a real app, this would add to cart/subscription
  }

  if (variant === 'suggestAddin') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="text-accent" size={24} />
          <h3 className="text-lg font-semibold">Smart Add-ins</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">Collagen Boost</p>
              <p className="text-sm text-gray-600">For skin health</p>
            </div>
            <span className="text-primary font-bold">+$2</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">Probiotic Power</p>
              <p className="text-sm text-gray-600">For gut health</p>
            </div>
            <span className="text-primary font-bold">+$3</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl p-6 border border-accent/20">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
          <Brain className="text-surface" size={20} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-text">AI Recommendations</h3>
          <p className="text-sm text-gray-600">Personalized blends for your goals</p>
        </div>
      </div>

      {!recommendations.length && !isGenerating && (
        <div className="text-center py-8">
          <Zap className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-600 mb-4">Ready to discover your perfect blend?</p>
          <button
            onClick={generateRecommendations}
            className="bg-gradient-to-r from-accent to-primary text-surface px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center space-x-2 mx-auto"
          >
            <Brain size={18} />
            <span>Generate AI Recommendations</span>
          </button>
        </div>
      )}

      {isGenerating && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">AI is analyzing your profile...</p>
          <p className="text-sm text-gray-500 mt-1">Creating your perfect blend</p>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-4">
          {recommendations.map((recommendation) => (
            <div key={recommendation.productId} className="relative">
              <div className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-accent to-primary text-surface text-xs px-2 py-1 rounded-full">
                {Math.round(recommendation.aiConfidence * 100)}% match
              </div>
              <ProductCard 
                product={recommendation}
                variant="compact"
                onAddToCart={handleAddToCart}
              />
              <div className="mt-2 p-3 bg-accent/5 rounded-lg">
                <p className="text-sm text-accent font-medium">
                  🧠 AI Insight: {recommendation.reason}
                </p>
              </div>
            </div>
          ))}
          
          <button
            onClick={generateRecommendations}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Generate New Recommendations
          </button>
        </div>
      )}
    </div>
  )
}

export default AIRecommendationWidget