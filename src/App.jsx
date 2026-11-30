import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const products = [
    {
      id: 1,
      name: 'The Little Joy Box',
      price: 799,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      name: 'The Celebration Box',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      name: 'The Sweet Moments Box',
      price: 999,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      name: 'The Thoughtful Box',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80',
    },
  ]

  function addToCart(product) {
    setCart((currentCart) => [...currentCart, product])
  }

  function removeFromCart(index) {
    setCart((currentCart) =>
      currentCart.filter((_, i) => i !== index)
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="website">
      <div className="announcement">
        Little joys, beautifully wrapped ✨
      </div>

      <nav className="navbar">
        <div className="logo">JOONKERI</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#custom">Custom Hampers</a>
          <a href="#about">Our Story</a>
        </div>

        <button
          className="cart-button"
          onClick={() => setShowCart(true)}
        >
          Bag ({cart.length})
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">THE ART OF GIFTING</p>

          <h1>
            Gifts that say
            <br />
            <em>more than words.</em>
          </h1>

          <p className="hero-description">
            Thoughtfully curated hampers for life's
            little moments and grand celebrations.
          </p>

          <a href="#shop" className="shop-button">
            EXPLORE THE COLLECTION
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85"
            alt="Beautifully wrapped gift"
          />
        </div>
      </section>

      <section className="categories" id="shop">
        <div className="section-heading">
          <p className="eyebrow">MADE FOR EVERY MOMENT</p>
          <h2>Find the perfect gift</h2>
        </div>

        <div className="category-grid">
          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80"
              alt="Birthday gifts"
            />
            <h3>Birthdays</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=800&q=80"
              alt="Celebration gifts"
            />
            <h3>Celebrations</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80"
              alt="Personalised gifts"
            />
            <h3>Just Because</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80"
              alt="Gift hampers"
            />
            <h3>Custom Hampers</h3>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="section-heading">
          <p className="eyebrow">CURATED WITH LOVE</p>
          <h2>Our little collection</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                className="add-button"
                onClick={() => addToCart(product)}
              >
                ADD TO BAG
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="custom-section" id="custom">
        <div className="custom-image">
          <img
            src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=1200&q=85"
            alt="Gift packaging"
          />
        </div>

        <div className="custom-content">
          <p className="eyebrow">YOUR GIFT. YOUR WAY.</p>

          <h2>
            A little personal.
            <br />
            A little magical.
          </h2>

          <p>
            Some gifts are too personal to be picked off a shelf.
            Create a hamper that's uniquely yours, filled with
            things they'll love.
          </p>

          <a href="#shop" className="shop-button">
            CREATE YOUR HAMPER
          </a>
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">A NOTE FROM JOONKERI</p>

        <h2>
          Because the best gifts
          <br />
          <em>make people feel.</em>
        </h2>

        <p>
          We believe gifting isn't about what's inside the box
          alone. It's about the thought, the anticipation,
          and the little smile when it's opened.
        </p>
      </section>

      <footer>
        <div className="footer-logo">JOONKERI</div>

        <p>Thoughtfully wrapped. Beautifully given.</p>

        <p className="copyright">
          © 2026 JOONKERI. All rights reserved.
        </p>
      </footer>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Gift Bag</h2>
              <button
                className="close-cart"
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your bag is waiting for a little joy.</p>
                <button
                  className="shop-button"
                  onClick={() => setShowCart(false)}
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div className="cart-item" key={index}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p>₹{item.price}</p>

                        <button
                          className="remove-button"
                          onClick={() => removeFromCart(index)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>

                  <button className="checkout-button">
                    PROCEED TO CHECKOUT
                  </button>

                  <p className="cart-note">
                    Shipping calculated at checkout.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App