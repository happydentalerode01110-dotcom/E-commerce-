import { useParams } from 'react-router-dom'
import products from '../data/products'
import './ProductDetails.css'

export default function ProductDetails() {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === parseInt(id)
  )

  if (!product) {
    return <h2>Product Not Found</h2>
  }

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-content">
        <h1>{product.name}</h1>

        <p className="price">
          ₹{product.price}
        </p>

        <p className="description">
          {product.description}
        </p>

        <button className="buy-btn">
          Buy Now
        </button>

        <button className="cart-btn">
          Add To Cart
        </button>
      </div>
    </div>
  )
}