import { Link } from 'react-router-dom'
import { FaStar, FaArrowRight } from 'react-icons/fa'
import './Item.css'

const Item = ({ id, nombre, precio, imagen, categoria, rating, stock }) => {
  const precioFormateado = precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  })

  return (
    <article className="item-card">
      <div className="item-card__img-wrapper">
        <img src={imagen} alt={nombre} className="item-card__img" />
        <span className="item-card__category">{categoria}</span>
      </div>

      <div className="item-card__body">
        <h3 className="item-card__name">{nombre}</h3>

        <div className="item-card__meta">
          <span className="item-card__rating" title={`${rating} estrellas`}>
            <FaStar /> <small>{rating}</small>
          </span>
          <span className={`item-card__stock ${stock < 5 ? 'low' : ''}`}>
            {stock < 5 ? `¡Solo ${stock}!` : `Stock: ${stock}`}
          </span>
        </div>

        <div className="item-card__footer">
          <span className="item-card__price">{precioFormateado}</span>
          <Link to={`/producto/${id}`} className="item-card__btn">
            Ver detalle <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default Item
