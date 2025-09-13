import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const UserProfileForm = ({ variant = 'editable' }) => {
  const { state, updateProfile } = useAppContext()
  const [formData, setFormData] = useState({
    dietaryRestrictions: state.profile?.dietaryRestrictions || [],
    healthGoals: state.profile?.healthGoals || [],
    allergies: state.profile?.allergies || [],
    activityLevel: state.profile?.activityLevel || 'moderate',
    flavorPreferences: state.profile?.flavorPreferences || [],
    ...state.profile
  })

  const isEditable = variant === 'editable'

  const dietaryOptions = [
    'vegan', 'vegetarian', 'gluten-free', 'keto', 'paleo', 'dairy-free'
  ]

  const healthGoalOptions = [
    'weight-loss', 'energy-boost', 'immunity', 'detox', 'muscle-gain', 'skin-health'
  ]

  const flavorOptions = [
    'sweet', 'citrus', 'green', 'tropical', 'berry', 'chocolate'
  ]

  const allergies = [
    'nuts', 'dairy', 'soy', 'gluten', 'shellfish', 'eggs'
  ]

  const handleArrayChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(formData)
  }

  const CheckboxGroup = ({ title, options, field, disabled = false }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">{title}</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData[field].includes(option)}
              onChange={() => handleArrayChange(field, option)}
              disabled={disabled || !isEditable}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm capitalize">{option.replace('-', ' ')}</span>
          </label>
        ))}
      </div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text mb-1">Name</label>
          <input
            type="text"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            disabled={!isEditable}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:bg-gray-50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-1">Activity Level</label>
          <select
            value={formData.activityLevel}
            onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
            disabled={!isEditable}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:bg-gray-50"
          >
            <option value="low">Low</option>
            <option value="moderate">Moderate</option>
            <option value="high">High</option>
            <option value="very-high">Very High</option>
          </select>
        </div>
      </div>

      {/* Dietary Restrictions */}
      <CheckboxGroup 
        title="Dietary Restrictions" 
        options={dietaryOptions} 
        field="dietaryRestrictions"
        disabled={!isEditable}
      />

      {/* Health Goals */}
      <CheckboxGroup 
        title="Health Goals" 
        options={healthGoalOptions} 
        field="healthGoals"
        disabled={!isEditable}
      />

      {/* Flavor Preferences */}
      <CheckboxGroup 
        title="Flavor Preferences" 
        options={flavorOptions} 
        field="flavorPreferences"
        disabled={!isEditable}
      />

      {/* Allergies */}
      <CheckboxGroup 
        title="Allergies" 
        options={allergies} 
        field="allergies"
        disabled={!isEditable}
      />

      {isEditable && (
        <button
          type="submit"
          className="w-full bg-primary text-surface py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Save Profile
        </button>
      )}
    </form>
  )
}

export default UserProfileForm