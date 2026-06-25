import './About.css'

export default function About() {
  return (
    <div className="about-container">

      <div className="about-banner">
        <h1>About Kavin E-Commerce</h1>
      </div>

      <div className="about-content">

        <h2>Who We Are</h2>

        <p>
          Kavin E-Commerce is an online
          shopping platform offering fashion,
          electronics, accessories and lifestyle
          products.
        </p>

        <div className="features">

          <div className="feature">
            <h3>🚚 Fast Delivery</h3>
          </div>

          <div className="feature">
            <h3>💳 Secure Payment</h3>
          </div>

          <div className="feature">
            <h3>🎁 Best Quality</h3>
          </div>

        </div>

      </div>

    </div>
  )
}