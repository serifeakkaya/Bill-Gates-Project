import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Receipt from './components/Receipt';
import { products, INITIAL_BALANCE, formatMoney } from './data/products';

function App() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [purchases, setPurchases] = useState(
    products.map(product => ({ id: product.id, quantity: 0 }))
  );
  
  // Satın alma fonksiyonu
  const handleBuy = (productId) => {
    const product = products.find(p => p.id === productId);
    
    if (balance >= product.price) {
      setBalance(balance - product.price);
      setPurchases(purchases.map(p => 
        p.id === productId 
          ? { ...p, quantity: p.quantity + 1 }
          : p
      ));
    }
  };
  
  // Satma fonksiyonu
  const handleSell = (productId) => {
    const product = products.find(p => p.id === productId);
    const purchase = purchases.find(p => p.id === productId);
    
    if (purchase.quantity > 0) {
      setBalance(balance + product.price);
      setPurchases(purchases.map(p => 
        p.id === productId 
          ? { ...p, quantity: p.quantity - 1 }
          : p
      ));
    }
  };

  return (
    <div className="app">
      <Header />
      
      <div className="balance">
        <h2>Mevcut Bakiye</h2>
        <div className="amount">{formatMoney(balance)}</div>
      </div>
      
      <div className="products-grid">
        {products.map(product => {
          const purchase = purchases.find(p => p.id === product.id);
          const canBuy = balance >= product.price;
          
          return (
            <ProductCard
              key={product.id}
              product={product}
              quantity={purchase.quantity}
              onBuy={() => handleBuy(product.id)}
              onSell={() => handleSell(product.id)}
              canBuy={canBuy}
            />
          );
        })}
      </div>
      
      <Receipt purchases={purchases} products={products} />
    </div>
  );
}

export default App;