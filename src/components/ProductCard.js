import React from 'react';
import { formatMoney } from '../data/products';

const ProductCard = ({ product, quantity, onBuy, onSell, canBuy }) => {
  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <h3>{product.name}</h3>
      <div className="product-price">{formatMoney(product.price)}</div>
      <div className="product-controls">
        <button 
          onClick={onSell} 
          disabled={quantity === 0}
          className="sell-btn"
        >
          Sell
        </button>
        <div className="quantity">{quantity}</div>
        <button 
          onClick={onBuy} 
          disabled={!canBuy}
          className="buy-btn"
        >
          Buy
        </button>
      </div>
    </div>
  );
};

export default ProductCard;