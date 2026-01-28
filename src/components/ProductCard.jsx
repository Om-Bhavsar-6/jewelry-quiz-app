import PropTypes from 'prop-types'
import '../styles/ProductCard.css'

function ProductCard({ product, answers }) {
  const getMatchReason = () => {
    const reasons = []
    
    if (answers.occasion && product.bestFor.includes(answers.occasion)) {
      reasons.push(`Perfect for ${answers.occasion}`)
    }
    if (answers.style && product.style === answers.style) {
      reasons.push(`Matches your ${answers.style} style`)
    }
    if (answers.metal && product.metal === answers.metal) {
      reasons.push(`Made in ${answers.metal}`)
    }
    
    return reasons.length > 0 
      ? reasons.join(' • ') 
      : 'Curated based on your preferences'
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toLocaleString()}</p>
        
        <div className="product-highlights">
          <span className="highlight">{product.metal}</span>
          <span className="highlight">{product.stone}</span>
          <span className="highlight">{product.style}</span>
        </div>
        
        <div className="match-reason">
          <p className="reason-label">Why this matches you:</p>
          <p className="reason-text">{getMatchReason()}</p>
        </div>
        
        <div className="product-actions">
          <button className="primary-btn">View Product</button>
          <button className="secondary-btn">Add to Wishlist</button>
        </div>
      </div>
    </div>
  )
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    metal: PropTypes.string.isRequired,
    stone: PropTypes.string.isRequired,
    style: PropTypes.string.isRequired,
    bestFor: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  answers: PropTypes.object.isRequired,
}

export default ProductCard
