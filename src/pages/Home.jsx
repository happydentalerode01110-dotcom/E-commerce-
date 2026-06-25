import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-content">
          <h1>Welcome to Kavin E-Commerce</h1>

          <p>
            Discover the latest products at the
            best prices.
          </p>

          <Link
            to="/products"
            className="shop-btn"
          >
            Shop Now
          </Link>
        </div>

      </section>
    </>
  )
}