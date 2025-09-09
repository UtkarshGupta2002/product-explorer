import React from 'react';
import ProductItem from './ProductItem.jsx';

function ProductList({ products, favorites, onToggleFavorite, currentPage, totalPages, onPageChange }) {
  return (
    <div>
      <div className="product-list">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            isFavorited={favorites.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            disabled={page === currentPage}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
