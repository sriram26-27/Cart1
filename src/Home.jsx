import React from 'react'
import './Home.css'
import fallbackImage from './assets/hero.png'

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Comfortable design with excellent sound quality.',
    price: '$119.99',
    image: 'https://via.placeholder.com/420x260/8b5cf6/ffffff?text=Headphones',
  },
  {
    name: 'Smart Speaker',
    description: 'Voice assistant and rich audio for every room.',
    price: '$89.99',
    image: 'https://via.placeholder.com/420x260/0ea5e9/ffffff?text=Speaker',
  },
  {
    name: 'Travel Backpack',
    description: 'Lightweight, durable, and easy to carry on the go.',
    price: '$64.99',
    image: 'https://via.placeholder.com/420x260/f59e0b/ffffff?text=Backpack',
  },
  {
    name: 'Fitness Tracker',
    description: 'Track workouts, health, and sleep with one device.',
    price: '$49.99',
    image: 'https://via.placeholder.com/420x260/22c55e/ffffff?text=Tracker',
  },
  {
    name: 'Portable Charger',
    description: 'Fast charging for phones, tablets, and more.',
    price: '$29.99',
    image: 'https://via.placeholder.com/420x260/ef4444/ffffff?text=Charger',
  },
]

function Home() {
  return (
    <main className="home">
      <section className="product-list">
        <div className="list-header">
          <h2>Popular Products</h2>
          <p>Check out five of our best picks for your next purchase.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-item" key={product.name}>
              <img
                className="product-image"
                src={product.image}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.src = fallbackImage
                }}
              />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span className="price">{product.price}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home;