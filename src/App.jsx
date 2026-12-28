import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Cart from './components/Cart'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const handleAddToCart = (product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const handleCheckout = () => {
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    )
    if (cartItems.length === 0) {
      alert('Your cart is empty. Please add products first.')
      return
    }
    alert(`Proceeding to payment for ₹${totalPrice.toFixed(2)}.`)
  }

  const handleClearCart = () => setCartItems([])

  const toggleCart = () => setCartOpen((open) => !open)

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div>
        <Navbar
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onToggleCart={toggleCart}
        />

        {cartOpen && (
          <div className="cart-drawer-root">
            <div className="cart-drawer-overlay" onClick={toggleCart} />
            <div className="cart-drawer">
              <Cart
                items={cartItems}
                onCheckout={handleCheckout}
                onClose={toggleCart}
                onClear={handleClearCart}
              />
            </div>
          </div>
        )}

        <main style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/products"
              element={
                <Products
                  items={cartItems}
                  onAdd={handleAddToCart}
                  onCheckout={handleCheckout}
                />
              }
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
