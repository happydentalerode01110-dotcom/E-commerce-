import React from 'react'
import './product.css'

export default function ProductCard({ product, onAdd }) {
  const { name, price, description, image } = product

  return (
    <div className="product-card">
      <div className="product-media">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="placeholder">{name.charAt(0)}</div>
        )}
      </div>
      <div className="product-body">
        <h3 className="product-title">{name}</h3>
        <p className="product-desc">{description}</p>
        <div className="product-footer">
          <span className="product-price">₹{price.toFixed(2)}</span>
          <button className="add-btn" onClick={() => onAdd?.(product)}>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
