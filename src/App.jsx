import { useMemo, useState } from 'react'
import './App.css'
import {Link} from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Noise-cancelling sound with extended battery life.',
    price: 119.99,
    oldPrice: 149.99,
    discount: 20,
    rating: 4.7,
    reviews: 1284,
    tag: 'Best seller',
  },
  {
    id: 2,
    name: 'Smart Speaker',
    description: 'Voice assistant, premium audio, and home automation.',
    price: 89.99,
    oldPrice: 109.99,
    discount: 18,
    rating: 4.5,
    reviews: 982,
    tag: 'Trending',
  },
  {
    id: 3,
    name: 'Travel Backpack',
    description: 'Lightweight, water-resistant, and easy to carry.',
    price: 64.99,
    oldPrice: 79.99,
    discount: 18,
    rating: 4.6,
    reviews: 540,
    tag: 'Hot deal',
  },
  {
    id: 4,
    name: 'Fitness Tracker',
    description: 'Sleep tracking, workout modes, and step counter.',
    price: 49.99,
    oldPrice: 59.99,
    discount: 17,
    rating: 4.3,
    reviews: 786,
    tag: 'Popular',
  },
  {
    id: 5,
    name: 'Portable Charger',
    description: 'Fast charging with dual USB ports and compact design.',
    price: 29.99,
    oldPrice: 39.99,
    discount: 25,
    rating: 4.8,
    reviews: 2080,
    tag: 'Value pack',
  },
  {
    id: 6,
    name: 'Laptop Stand',
    description: 'Ergonomic aluminum stand for laptops and tablets.',
    price: 34.99,
    oldPrice: 44.99,
    discount: 22,
    rating: 4.4,
    reviews: 642,
    tag: 'Editor’s pick',
  },
]

const formatCurrency = (value) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

function App() {
  const [cart, setCart] = useState({})

  const addToCart = (productId) =>
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }))

  const removeFromCart = (productId) =>
    setCart((current) => {
      const next = { ...current }
      if (!next[productId]) return current
      next[productId] -= 1
      if (next[productId] <= 0) {
        delete next[productId]
      }
      return next
    })

  const clearCart = () => setCart({})

  const cartItems = useMemo(
    () =>
      Object.entries(cart).map(([id, quantity]) => {
        const product = products.find((item) => item.id === Number(id))
        return {
          ...product,
          quantity,
          total: product.price * quantity,
        }
      }),
    [cart],
  )

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <main className="cart-app">
      <section className="product-panel">
        <div className="product-header">
          <div>
            <span className="tagline">Daily Deals</span>
            <h1>Explore top products</h1>
            <p className="intro">
              Shop with confidence: discover high-rated items with fast delivery
              and great savings.
            </p>
          </div>
          <div className="search-block">
            <input type="search" placeholder="Search products" />
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-card__badge">{product.tag}</div>
              <div className="product-card__image" aria-hidden="true">
                <span>{product.name.split(' ')[0]}</span>
              </div>
              <div className="product-card__content">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <div className="product-card__meta">
                  <span className="rating">★ {product.rating}</span>
                  <span>{product.reviews.toLocaleString()} reviews</span>
                </div>
                <div className="price-row">
                  <strong>{formatCurrency(product.price)}</strong>
                  <span className="old-price">{formatCurrency(product.oldPrice)}</span>
                  <span className="discount">{product.discount}% off</span>
                </div>
              </div>
              <button
                className="cart-button"
                type="button"
                onClick={() => addToCart(product.id)}
              >
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </section>

      <aside className="summary-panel">
        <div className="summary-header">
          <div>
            <h2>Your cart</h2>
            <p>Items in your cart appear here for easy checkout.</p>
          </div>
          <div className="cart-count">{cartItems.length}</div>
        </div>

        {cartItems.length === 0 ? (
          <p>Your cart is empty. Add a product to start shopping.</p>
        ) : (
          <div className="product-list">
            {cartItems.map((item) => (
              <article key={item.id} className="product-item">
                <div className="product-info">
                  <div>
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                  </div>
                  <div className="price-block">
                    <span className="label">Item total</span>
                    <strong>{formatCurrency(item.total)}</strong>
                  </div>
                </div>
                <div className="product-actions">
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      disabled={item.quantity <= 0}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => setCart((current) => {
                      const next = { ...current }
                      delete next[item.id]
                      return next
                    })}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="summary-row">
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <div className="summary-row">
          <span>Estimated tax</span>
          <strong>{formatCurrency(tax)}</strong>
        </div>
        <div className="total-row">
          <span>Total</span>
          <strong>{formatCurrency(total)}</strong>
        </div>

        <button
          className="checkout-btn"
          type="button"
          disabled={cartItems.length === 0}
          onClick={clearCart}
        >
          {cartItems.length === 0 ? 'Add items to checkout' : 'Complete purchase'}
        </button>
      </aside>
    </main>
  )
}

export default App;