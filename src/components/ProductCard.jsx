import React from 'react'
import { Plus, Star } from 'lucide-react'

const ProductCard = ({ product, variant = 'withImage', onAddToCart, className = '' }) => {
  const isCompact = variant === 'compact'

  return (
    <div className={`bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow ${className}`}>
      {/* Product Image */}
      {!isCompact && (
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="%23f3f4f6"/><text x="50%" y="50%" font-family="system-ui" font-size="16" fill="%23666" text-anchor="middle" dy=".3em">${product.name}</text></svg>`
            }}
          />
          <div className="absolute top-2 right-2 bg-primary text-surface text-xs px-2 py-1 rounded-full">
            ${product.price}
          </div>
        </div>
      )}

      {/* Product Info */}
      <div className={isCompact ? 'p-3' : 'p-4'}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className={`font-semibold text-text ${isCompact ? 'text-sm' : 'text-lg'}`}>
              {product.name}
            </h3>
            {isCompact && (
              <span className="text-primary font-bold">${product.price}</span>
            )}
          </div>
          {!isCompact && (
            <div className="flex items-center space-x-1 text-yellow-500">
              <Star size={16} fill="currentColor" />
              <span className="text-sm">4.8</span>
            </div>
          )}
        </div>

        <p className={`text-gray-600 mb-3 ${isCompact ? 'text-xs' : 'text-sm'}`}>
          {isCompact ? product.description.substring(0, 60) + '...' : product.description}
        </p>

        {/* Dietary Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.dietaryTags.slice(0, isCompact ? 2 : 3).map((tag) => (
            <span 
              key={tag}
              className={`bg-accent/10 text-accent rounded-full font-medium ${isCompact ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Nutrition Info */}
        {!isCompact && (
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-600 mb-4">
            <div>
              <div className="font-semibold">{product.nutritionalInfo.calories}</div>
              <div>Calories</div>
            </div>
            <div>
              <div className="font-semibold">{product.nutritionalInfo.protein}g</div>
              <div>Protein</div>
            </div>
            <div>
              <div className="font-semibold">{product.nutritionalInfo.fiber}g</div>
              <div>Fiber</div>
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={() => onAddToCart && onAddToCart(product)}
          className={`w-full bg-primary text-surface rounded-lg font-medium transition-colors hover:bg-primary/90 flex items-center justify-center space-x-2 ${isCompact ? 'py-2 text-sm' : 'py-3'}`}
        >
          <Plus size={isCompact ? 16 : 18} />
          <span>Add to {isCompact ? 'Cart' : 'Subscription'}</span>
        </button>
      </div>
    </div>
  )
}

export default ProductCard