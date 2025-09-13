import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  user: null,
  profile: null,
  products: [],
  orders: [],
  recommendations: [],
  subscription: null,
  isAuthenticated: false,
  onboardingComplete: false,
}

// Sample data
const sampleProducts = [
  {
    productId: 1,
    name: "Green Goddess",
    description: "Kale, spinach, cucumber, green apple, lemon, ginger",
    ingredients: ["kale", "spinach", "cucumber", "green apple", "lemon", "ginger"],
    nutritionalInfo: { calories: 85, protein: 3, carbs: 18, fiber: 5 },
    dietaryTags: ["vegan", "gluten-free", "detox"],
    price: 8.99,
    imageUrl: "/api/placeholder/300/300",
    category: "juice"
  },
  {
    productId: 2,
    name: "Tropical Immunity",
    description: "Pineapple, mango, orange, turmeric, coconut water",
    ingredients: ["pineapple", "mango", "orange", "turmeric", "coconut water"],
    nutritionalInfo: { calories: 120, protein: 2, carbs: 28, fiber: 3 },
    dietaryTags: ["vegan", "gluten-free", "immunity"],
    price: 9.99,
    imageUrl: "/api/placeholder/300/300",
    category: "smoothie"
  },
  {
    productId: 3,
    name: "Protein Power",
    description: "Banana, peanut butter, protein powder, almond milk, cacao",
    ingredients: ["banana", "peanut butter", "protein powder", "almond milk", "cacao"],
    nutritionalInfo: { calories: 320, protein: 25, carbs: 35, fiber: 8 },
    dietaryTags: ["protein", "post-workout"],
    price: 12.99,
    imageUrl: "/api/placeholder/300/300",
    category: "smoothie"
  },
  {
    productId: 4,
    name: "Antioxidant Berry",
    description: "Blueberry, raspberry, acai, pomegranate, coconut milk",
    ingredients: ["blueberry", "raspberry", "acai", "pomegranate", "coconut milk"],
    nutritionalInfo: { calories: 95, protein: 2, carbs: 22, fiber: 6 },
    dietaryTags: ["vegan", "antioxidant", "brain-health"],
    price: 10.99,
    imageUrl: "/api/placeholder/300/300",
    category: "smoothie"
  }
]

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { 
        ...state, 
        user: action.payload, 
        isAuthenticated: !!action.payload 
      }
    case 'SET_PROFILE':
      return { ...state, profile: action.payload }
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload }
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] }
    case 'COMPLETE_ONBOARDING':
      return { ...state, onboardingComplete: true }
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize sample data
  useEffect(() => {
    dispatch({ type: 'SET_PRODUCTS', payload: sampleProducts })
  }, [])

  // App actions
  const actions = {
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user }),
    setProfile: (profile) => dispatch({ type: 'SET_PROFILE', payload: profile }),
    updateProfile: (updates) => dispatch({ type: 'UPDATE_PROFILE', payload: updates }),
    setRecommendations: (recommendations) => dispatch({ type: 'SET_RECOMMENDATIONS', payload: recommendations }),
    setSubscription: (subscription) => dispatch({ type: 'SET_SUBSCRIPTION', payload: subscription }),
    addOrder: (order) => dispatch({ type: 'ADD_ORDER', payload: order }),
    completeOnboarding: () => dispatch({ type: 'COMPLETE_ONBOARDING' }),
  }

  return (
    <AppContext.Provider value={{ state, ...actions }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}