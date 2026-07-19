import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductoById } from '../firebase/productosService'
import Seo from '../components/seo/Seo'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    setLoading(true)
    getProductoById(id)
      .then((encontrado) => setProducto(encontrado))
      .catch((err) => {
        console.error('Error al cargar el producto:', err)
        setProducto(null)
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = () => {
    addToCart(producto, cantidad)
    setAgregado(true)
    setTimeout(() => setAgregado(false), 2000)
  }

  if (loading) {
    return (
      <div className="detail__loading">
        <div className="detail__spinner" />
        <p>Cargando producto...</p>
      </div>
    )
  }

  if (!producto) {
    return (
      <div className="detail__not-found">
        <span>😕</span>
        <h2>Producto no encontrado</h2>
        <Link to="/productos" className="detail__back-btn">← Ver todos los productos</Link>
      </div>
    )
  }

  const precioFormateado = producto.precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  })

  const estrellas = '★'.repeat(Math.round(producto.rating)) + '☆'.repeat(5 - Math.round(producto.rating))

  return (
    <div className="detail">
      <Seo title={producto.nombre} description={producto.descripcion} />
      <div className="detail__container">
        <Link to="/productos" className="detail__breadcrumb">← Volver al catálogo</Link>

        <div className="detail__card">
          <div className="detail__img-wrapper">
            <img src={producto.imagen} alt={producto.nombre} className="detail__img" />
            <span className="detail__category">{producto.categoria}</span>
          </div>

          <div className="detail__info">
            <h1 className="detail__name">{producto.nombre}</h1>

            <div className="detail__rating">
              <span className="detail__stars">{estrellas}</span>
              <span className="detail__rating-num">{producto.rating} / 5</span>
            </div>

            <p className="detail__description">{producto.descripcion}</p>

            <div className="detail__price">{precioFormateado}</div>

            <div className="detail__stock-info">
              📦 {producto.stock < 5
                ? <span className="detail__stock--low">¡Solo quedan {producto.stock} unidades!</span>
                : <span>{producto.stock} unidades disponibles</span>}
            </div>

            <div className="detail__quantity">
              <span className="detail__quantity-label">Cantidad:</span>
              <div className="detail__quantity-ctrl">
                <button
                  onClick={() => setCantidad((q) => Math.max(1, q - 1))}
                  className="detail__qty-btn"
                  aria-label="Reducir cantidad"
                >−</button>
                <span className="detail__qty-num">{cantidad}</span>
                <button
                  onClick={() => setCantidad((q) => Math.min(producto.stock, q + 1))}
                  className="detail__qty-btn"
                  aria-label="Aumentar cantidad"
                >+</button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`detail__add-btn ${agregado ? 'added' : ''}`}
              disabled={agregado}
            >
              {agregado ? '✅ ¡Agregado al carrito!' : '🛒 Agregar al carrito'}
            </button>

            <Link to="/carrito" className="detail__cart-link">
              Ver carrito →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
