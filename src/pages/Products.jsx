import ProductGrid from '../components/ProductGrid'

export default function Products({ onAdd }) {
  return (
    <div style={{ padding: '20px' }}>
      <ProductGrid onAdd={onAdd} />
    </div>
  )
}
