// src/components/MenuItem.jsx
import React from 'react';

const MenuItem = ({ name, price, description, isVegetarian }) => {
  return (
    <div className="menu-item-card">
      <div className="item-header">
        {/* Name and Price Display */}
        <h3 className="item-name">{name}</h3>
        <span className="item-price">${price.toFixed(2)}</span>
      </div>
      
      {/* Conditional Rendering for Vegetarian Badge (2 Points) */}
      {isVegetarian && (
        // The veg-badge class will be styled distinctively in App.css
        <span className="veg-badge">🌱 Vegetarian</span> 
      )}

      <p className="item-description">{description}</p>
    </div>
  );
};

export default MenuItem;