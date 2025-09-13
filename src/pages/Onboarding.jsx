import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const Onboarding = () => {
  const { setUser, setProfile, completeOnboarding } = useAppContext()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dietaryRestrictions: [],
    healthGoals: [],
    allergies: [],
    activityLevel: 'moderate',
    flavorPreferences: [],
  })

  const steps = [
    {
      title: "Welcome to GlowJuice AI",
      subtitle: "Let's create your personalized wellness profile",
      component: WelcomeStep
    },
    {
      title: "Tell us about yourself",
      subtitle: "Basic information to get started",
      component: BasicInfoStep
    },
    {
      title: "Dietary preferences",
      subtitle: "Help us understand your dietary needs",
      component: DietaryStep
    },
    {
      title: "Your wellness goals",
      subtitle: "What do you want to achieve?",
      component: GoalsStep
    },
    {
      title: "Flavor preferences",
      subtitle: "What tastes do you enjoy?",
      component: FlavorStep
    },
    {
      title: "Almost ready!",
      subtitle: "Review your profile and get started",
      component: ReviewStep
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      setUser({
        name: formData.name,
        email: formData.email,
        userId: 'user-1'
      })
      setProfile(formData)
      completeOnboarding()
      navigate('/')
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleArrayChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }))
  }

  function WelcomeStep() {
    return (
      <div className="text-center space-y-6">
        <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto flex items-center justify-center text-surface text-3xl font-bold">
          GJ
        </div>
        <div>
          <h2 className="text-3xl font-bold text-text mb-4">Welcome to GlowJuice AI</h2>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Discover personalized nutrition that adapts to your unique wellness journey. 
            Our AI creates custom blends tailored just for you.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
          <div className="p-4 bg-primary/5 rounded-lg">
            <div className="w-8 h-8 bg-primary/20 rounded-lg mx-auto mb-2"></div>
            <h3 className="font-semibold text-sm">AI-Powered</h3>
            <p className="text-xs text-gray-600">Smart recommendations</p>
          </div>
          <div className="p-4 bg-accent/5 rounded-lg">
            <div className="w-8 h-8 bg-accent/20 rounded-lg mx-auto mb-2"></div>
            <h3 className="font-semibold text-sm">Personalized</h3>
            <p className="text-xs text-gray-600">Tailored to your goals</p>
          </div>
          <div className="p-4 bg-primary/5 rounded-lg">
            <div className="w-8 h-8 bg-primary/20 rounded-lg mx-auto mb-2"></div>
            <h3 className="font-semibold text-sm">Fresh Delivery</h3>
            <p className="text-xs text-gray-600">Delivered to your door</p>
          </div>
        </div>
      </div>
    )
  }

  function BasicInfoStep() {
    return (
      <div className="space-y-6 max-w-md mx-auto">
        <div>
          <label className="block text-sm font-medium text-text mb-2">Your Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-2">Email Address</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-2">Activity Level</label>
          <select
            value={formData.activityLevel}
            onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="low">Low - Sedentary lifestyle</option>
            <option value="moderate">Moderate - Regular exercise</option>
            <option value="high">High - Very active</option>
            <option value="very-high">Very High - Athlete level</option>
          </select>
        </div>
      </div>
    )
  }

  function DietaryStep() {
    const options = ['vegan', 'vegetarian', 'gluten-free', 'keto', 'paleo', 'dairy-free', 'nut-free', 'soy-free']
    const allergies = ['nuts', 'dairy', 'soy', 'gluten', 'shellfish', 'eggs']
    
    return (
      <div className="space-y-8 max-w-2xl mx-auto">
        <div>
          <h3 className="text-lg font-semibold mb-4">Dietary Restrictions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => handleArrayChange('dietaryRestrictions', option)}
                className={`p-3 rounded-lg border-2 transition-colors text-left ${
                  formData.dietaryRestrictions.includes(option)
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                    formData.dietaryRestrictions.includes(option)
                      ? 'border-primary bg-primary'
                      : 'border-gray-300'
                  }`}>
                    {formData.dietaryRestrictions.includes(option) && (
                      <Check size={12} className="text-white" />
                    )}
                  </div>
                  <span className="capitalize font-medium">{option.replace('-', ' ')}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Allergies & Sensitivities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allergies.map((allergy) => (
              <button
                key={allergy}
                onClick={() => handleArrayChange('allergies', allergy)}
                className={`p-3 rounded-lg border-2 transition-colors text-left ${
                  formData.allergies.includes(allergy)
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                    formData.allergies.includes(allergy)
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300'
                  }`}>
                    {formData.allergies.includes(allergy) && (
                      <Check size={12} className="text-white" />
                    )}
                  </div>
                  <span className="capitalize font-medium">{allergy}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function GoalsStep() {
    const goals = [
      { id: 'weight-loss', name: 'Weight Management', icon: '⚖️' },
      { id: 'energy-boost', name: 'Energy Boost', icon: '⚡' },
      { id: 'immunity', name: 'Immune Support', icon: '🛡️' },
      { id: 'detox', name: 'Detox & Cleanse', icon: '🌿' },
      { id: 'muscle-gain', name: 'Muscle Building', icon: '💪' },
      { id: 'skin-health', name: 'Skin Health', icon: '✨' },
      { id: 'brain-health', name: 'Mental Clarity', icon: '🧠' },
      { id: 'digestive', name: 'Digestive Health', icon: '🌱' }
    ]

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">What are your wellness goals?</h3>
          <p className="text-gray-600">Select all that apply - we'll personalize your recommendations</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {goals.map((goal) => (
            <button
              key={goal.id}
              onClick={() => handleArrayChange('healthGoals', goal.id)}
              className={`p-4 rounded-lg border-2 transition-colors text-left ${
                formData.healthGoals.includes(goal.id)
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{goal.icon}</span>
                <div className="flex-1">
                  <h4 className="font-semibold">{goal.name}</h4>
                </div>
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  formData.healthGoals.includes(goal.id)
                    ? 'border-primary bg-primary'
                    : 'border-gray-300'
                }`}>
                  {formData.healthGoals.includes(goal.id) && (
                    <Check size={14} className="text-white" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  function FlavorStep() {
    const flavors = [
      { id: 'sweet', name: 'Sweet & Fruity', desc: 'Berries, tropical fruits, natural sweeteners' },
      { id: 'citrus', name: 'Citrus Fresh', desc: 'Orange, lemon, lime, grapefruit' },
      { id: 'green', name: 'Green & Earthy', desc: 'Kale, spinach, cucumber, celery' },
      { id: 'tropical', name: 'Tropical Paradise', desc: 'Mango, pineapple, coconut, passion fruit' },
      { id: 'berry', name: 'Berry Blast', desc: 'Blueberry, strawberry, raspberry, acai' },
      { id: 'chocolate', name: 'Rich & Indulgent', desc: 'Cacao, chocolate, coffee, vanilla' }
    ]

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">What flavors do you love?</h3>
          <p className="text-gray-600">Help us create blends you'll actually enjoy</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {flavors.map((flavor) => (
            <button
              key={flavor.id}
              onClick={() => handleArrayChange('flavorPreferences', flavor.id)}
              className={`p-4 rounded-lg border-2 transition-colors text-left ${
                formData.flavorPreferences.includes(flavor.id)
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 ${
                  formData.flavorPreferences.includes(flavor.id)
                    ? 'border-primary bg-primary'
                    : 'border-gray-300'
                }`}>
                  {formData.flavorPreferences.includes(flavor.id) && (
                    <Check size={14} className="text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{flavor.name}</h4>
                  <p className="text-sm text-gray-600">{flavor.desc}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  function ReviewStep() {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Your Profile Summary</h3>
          <p className="text-gray-600">Review your information and get ready for personalized recommendations!</p>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Basic Information</h4>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Activity Level:</strong> {formData.activityLevel}</p>
          </div>

          {formData.dietaryRestrictions.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Dietary Restrictions</h4>
              <div className="flex flex-wrap gap-2">
                {formData.dietaryRestrictions.map((restriction) => (
                  <span key={restriction} className="bg-primary/10 text-primary px-2 py-1 rounded text-sm capitalize">
                    {restriction.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}

          {formData.healthGoals.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Health Goals</h4>
              <div className="flex flex-wrap gap-2">
                {formData.healthGoals.map((goal) => (
                  <span key={goal} className="bg-accent/10 text-accent px-2 py-1 rounded text-sm capitalize">
                    {goal.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}

          {formData.flavorPreferences.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Flavor Preferences</h4>
              <div className="flex flex-wrap gap-2">
                {formData.flavorPreferences.map((flavor) => (
                  <span key={flavor} className="bg-primary/10 text-primary px-2 py-1 rounded text-sm capitalize">
                    {flavor}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-center bg-gradient-to-r from-primary/5 to-accent/5 p-6 rounded-lg border border-primary/20">
          <h4 className="font-semibold text-lg mb-2">🎉 You're all set!</h4>
          <p className="text-gray-600">
            Our AI will use this information to create personalized juice and smoothie recommendations just for you.
          </p>
        </div>
      </div>
    )
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <div className="bg-surface shadow-card sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-surface font-bold text-sm">GJ</span>
              </div>
              <span className="font-semibold">Setup</span>
            </div>
            <div className="text-sm text-gray-600">
              {currentStep + 1} of {steps.length}
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">
              {steps[currentStep].title}
            </h1>
            <p className="text-gray-600">
              {steps[currentStep].subtitle}
            </p>
          </div>

          <div className="mb-8">
            <CurrentStepComponent />
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center max-w-md mx-auto">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && (!formData.name || !formData.email)) ||
                (currentStep === 3 && formData.healthGoals.length === 0)
              }
              className="flex items-center space-x-2 bg-primary text-surface px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Onboarding