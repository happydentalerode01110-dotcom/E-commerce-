import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Navbar.css'

export default function Navbar({ cartCount = 0, onToggleCart }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Kavin Store</Link>
      </div>


      <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>


        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>

      <button className="cart-toggle" onClick={onToggleCart}>
        Cart ({cartCount})
      </button>
    </nav>
  )
}