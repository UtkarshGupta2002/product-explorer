import React from 'react';

function ProductItem({ product, isFavorited, onToggleFavorite }) {
  return (
    <div className="product-item">
      <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating}</p>
      <button
        className={`favorite-btn ${isFavorited ? 'favorited' : ''}`}
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorited ? '❤️' : '🤍'}
      </button>
    </div>
  );
}

export default ProductItem;
