import React, { useState, useMemo } from 'react'
import { Search, Filter, SlidersHorizontal } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

const Discover = () => {
  const { state } = useAppContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDietaryTags, setSelectedDietaryTags] = useState([])
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('name')

  const categories = ['all', 'juice', 'smoothie', 'snack']
  const dietaryTags = ['vegan', 'gluten-free', 'keto', 'protein', 'detox', 'immunity']

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = state.products.filter(product => {
      // Search filter
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      // Category filter
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      
      // Dietary tags filter
      const matchesDietary = selectedDietaryTags.length === 0 ||
                            selectedDietaryTags.some(tag => product.dietaryTags.includes(tag))

      return matchesSearch && matchesCategory && matchesDietary
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'calories':
          return a.nutritionalInfo.calories - b.nutritionalInfo.calories
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [state.products, searchTerm, selectedCategory, selectedDietaryTags, sortBy])

  const handleDietaryTagToggle = (tag) => {
    setSelectedDietaryTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const handleAddToCart = (product) => {
    console.log('Adding to cart:', product)
    // In a real app, this would add to cart/subscription
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text mb-2">Discover Products</h1>
        <p className="text-gray-600">Find the perfect blend for your wellness journey</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search juices, smoothies, or ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-primary text-surface'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <SlidersHorizontal size={18} />
            <span>Filters</span>
          </button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="bg-surface p-4 rounded-lg shadow-card space-y-4">
            {/* Dietary Tags */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Dietary Preferences</label>
              <div className="flex flex-wrap gap-2">
                {dietaryTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleDietaryTagToggle(tag)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors capitalize ${
                      selectedDietaryTags.includes(tag)
                        ? 'bg-primary text-surface'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="calories">Calories</option>
              </select>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setSelectedDietaryTags([])
                setSelectedCategory('all')
                setSearchTerm('')
                setSortBy('name')
              }}
              className="text-primary font-medium hover:underline"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-600">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
          {selectedDietaryTags.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Filtered by:</span>
              {selectedDietaryTags.map((tag) => (
                <span
                  key={tag}
                  className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium capitalize"
                >
                  {tag.replace('-', ' ')}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.productId}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={() => {
                setSelectedDietaryTags([])
                setSelectedCategory('all')
                setSearchTerm('')
                setSortBy('name')
              }}
              className="bg-primary text-surface px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Discover