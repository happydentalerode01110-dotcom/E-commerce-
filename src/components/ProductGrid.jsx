import React from 'react'
import products from '../data/products'
import ProductCard from './ProductCard'
import '../App.css'

export default function ProductGrid({ onAdd }) {
  return (
    <section className="product-section">
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
