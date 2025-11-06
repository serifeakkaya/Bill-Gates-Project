import React from 'react';
import { formatMoney } from '../data/products';

const Receipt = ({ purchases, products }) => {
  const purchasedItems = purchases.filter(p => p.quantity > 0);
  
  if (purchasedItems.length === 0) {
    return (
      <div className="receipt">
        <h2>🧾 Fiş</h2>
        <div className="receipt-empty">Henüz hiçbir şey satın almadınız.</div>
      </div>
    );
  }
  
  const totalSpent = purchasedItems.reduce((sum, purchase) => {
    const product = products.find(p => p.id === purchase.id);
    return sum + (product.price * purchase.quantity);
  }, 0);
  
  return (
    <div className="receipt">
      <h2>🧾 Fiş</h2>
      <div className="receipt-items">
        {purchasedItems.map(purchase => {
          const product = products.find(p => p.id === purchase.id);
          const itemTotal = product.price * purchase.quantity;
          
          return (
            <div key={purchase.id} className="receipt-item">
              <div className="receipt-item-info">
                <div className="receipt-item-image">{product.image}</div>
                <div className="receipt-item-details">
                  <h4>{product.name}</h4>
                  <p>{purchase.quantity} adet × {formatMoney(product.price)}</p>
                </div>
              </div>
              <div className="receipt-item-total">{formatMoney(itemTotal)}</div>
            </div>
          );
        })}
      </div>
      <div className="receipt-total">
        <h3>Toplam Harcama:</h3>
        <div className="total-amount">{formatMoney(totalSpent)}</div>
      </div>
    </div>
  );
};

export default Receipt;