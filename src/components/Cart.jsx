import React from 'react'

export default function Cart({ items, onCheckout, onClose, onClear }) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.price, 0)

  return (
    <section className="cart-panel">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <div className="cart-header-actions">
          {onClose ? (
            <button className="cart-close" onClick={onClose}>
              ×
            </button>
          ) : null}
          <span className="cart-count">{itemCount} item{itemCount === 1 ? '' : 's'}</span>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="cart-empty">No products added yet. Click Add to cart to see them here.</p>
      ) : (
        <>
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                ) : null}
                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <div className="cart-item-price">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-actions-row">
            <button className="clear-cart-btn" onClick={onClear}>
              Clear cart
            </button>
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </section>
  )
}
