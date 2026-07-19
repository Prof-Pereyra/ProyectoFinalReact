import { useParams, Link } from 'react-router-dom'
import ItemListContainer from '../components/itemListContainer/ItemListContainer'
import Seo from '../components/seo/Seo'
import './Products.css'

const categorias = [
  { id: 'todos', label: '🛍️ Todos' },
  { id: 'electronica', label: '💻 Electrónica' },
  { id: 'accesorios', label: '🎒 Accesorios' },
  { id: 'hogar', label: '🏠 Hogar' },
]

const Products = () => {
  const { categoria } = useParams()
  const categoriaActiva = categoria || 'todos'

  return (
    <div className="products-page">
      <Seo
        title="Catálogo de Productos"
        description="Explorá todo nuestro catálogo de productos por categoría al mejor precio."
      />
      <div className="products-page__container">
        <div className="products-page__header">
          <h1 className="products-page__title">Catálogo de Productos</h1>
          <p className="products-page__subtitle">
            Encontrá todo lo que necesitás al mejor precio
          </p>
        </div>

        <div className="products-page__filters">
          {categorias.map((cat) => (
            <Link
              key={cat.id}
              to={cat.id === 'todos' ? '/productos' : `/categorias/${cat.id}`}
              className={`products-page__filter-btn ${categoriaActiva === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <ItemListContainer
          key={categoriaActiva}
          categoria={categoriaActiva === 'todos' ? null : categoriaActiva}
          showSearch
          pageSize={6}
        />
      </div>
    </div>
  )
}

export default Products
