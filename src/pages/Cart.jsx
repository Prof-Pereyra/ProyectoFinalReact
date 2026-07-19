import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Seo from '../components/seo/Seo'
import './Cart.css'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()

  const precioFormateado = (precio) =>
    precio.toLocaleString('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    })

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <Seo title="Carrito" description="Revisá los productos de tu carrito de compras." />
        <div className="cart__container">
          <div className="cart__empty">
            <span className="cart__empty-icon">🛒</span>
            <h2>Tu carrito está vacío</h2>
            <p>Explorá nuestro catálogo y encontrá algo que te guste.</p>
            <Link to="/productos" className="cart__empty-btn">Ver productos</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <Seo title="Mi Carrito" description="Revisá los productos de tu carrito de compras." />
      <div className="cart__container">
        <div className="cart__header">
          <h1 className="cart__title">Mi Carrito</h1>
          <span className="cart__count">{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</span>
        </div>

        <div className="cart__layout">
          {/* Items */}
          <div className="cart__items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart__item">
                <div className="cart__item-img-wrapper">
                  <img src={item.imagen} alt={item.nombre} className="cart__item-img" />
                </div>

                <div className="cart__item-info">
                  <h3 className="cart__item-name">{item.nombre}</h3>
                  <span className="cart__item-cat">{item.categoria}</span>
                  <span className="cart__item-unit-price">
                    {precioFormateado(item.precio)} c/u
                  </span>
                </div>

                <div className="cart__item-controls">
                  <div className="cart__qty-ctrl">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="cart__qty-btn"
                      aria-label="Reducir"
                    >−</button>
                    <span className="cart__qty-num">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="cart__qty-btn"
                      aria-label="Aumentar"
                    >+</button>
                  </div>

                  <span className="cart__item-subtotal">
                    {precioFormateado(item.precio * item.quantity)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="cart__remove-btn"
                    aria-label="Eliminar producto"
                  >🗑️</button>
                </div>
              </div>
            ))}

            <button onClick={clearCart} className="cart__clear-btn">
              🗑️ Vaciar carrito
            </button>
          </div>

          {/* Resumen */}
          <aside className="cart__summary">
            <h2 className="cart__summary-title">Resumen del pedido</h2>

            <div className="cart__summary-rows">
              <div className="cart__summary-row">
                <span>Subtotal ({totalItems} productos)</span>
                <span>{precioFormateado(totalPrice)}</span>
              </div>
              <div className="cart__summary-row">
                <span>Envío</span>
                <span className="cart__free">Gratis 🎉</span>
              </div>
              <div className="cart__summary-row cart__summary-total">
                <span>Total</span>
                <span>{precioFormateado(totalPrice)}</span>
              </div>
            </div>

            <button className="cart__checkout-btn">
              Finalizar compra →
            </button>

            <Link to="/productos" className="cart__continue-link">
              ← Seguir comprando
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default Cart
