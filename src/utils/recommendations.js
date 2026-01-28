import { products } from '../data/products'

/**
 * Generate personalized product recommendations based on quiz answers
 * @param {Object} answers - User's quiz answers
 * @returns {Array} - Array of recommended products
 */
export function getRecommendations(answers) {
  // Score each product based on how well it matches the answers
  const scoredProducts = products.map(product => {
    let score = 0
    
    // Occasion match (high weight)
    if (answers.occasion && product.bestFor.includes(answers.occasion)) {
      score += 10
    }
    
    // Style match (high weight)
    if (answers.style && product.style === answers.style) {
      score += 8
    }
    
    // Metal match (medium weight)
    if (answers.metal && product.metal === answers.metal) {
      score += 6
    }
    
    // Stone preference match (medium weight)
    if (answers.stone) {
      if (answers.stone === product.stone) {
        score += 5
      } else if (answers.stone === 'both' && product.stone !== 'none') {
        score += 3
      }
    }
    
    // Budget match (high weight)
    if (answers.budget) {
      const budgetRanges = {
        'under-500': [0, 500],
        '500-1000': [500, 1000],
        '1000-2500': [1000, 2500],
        '2500-5000': [2500, 5000],
        '5000-plus': [5000, Infinity]
      }
      
      const [min, max] = budgetRanges[answers.budget] || [0, Infinity]
      if (product.price >= min && product.price <= max) {
        score += 10
      } else {
        // Slight penalty for out of budget but keep in consideration
        score -= 3
      }
    }
    
    // Timeline consideration (low weight, just adds variety)
    if (answers.timeline === 'urgent' && product.inStock) {
      score += 2
    }
    
    return {
      ...product,
      score
    }
  })
  
  // Sort by score and return top 4-5 products
  const recommendations = scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
  
  // If we have less than 3 recommendations, add some popular fallbacks
  if (recommendations.length < 3) {
    const fallbacks = products
      .filter(p => !recommendations.find(r => r.id === p.id))
      .slice(0, 3 - recommendations.length)
    recommendations.push(...fallbacks)
  }
  
  return recommendations
}

/**
 * Format budget value for display
 * @param {string} budgetValue - Budget value from quiz
 * @returns {string} - Formatted budget string
 */
export function formatBudget(budgetValue) {
  const budgetMap = {
    'under-500': 'Under $500',
    '500-1000': '$500 - $1,000',
    '1000-2500': '$1,000 - $2,500',
    '2500-5000': '$2,500 - $5,000',
    '5000-plus': '$5,000+'
  }
  return budgetMap[budgetValue] || budgetValue
}
