import { Link } from 'react-router-dom'
import ItemListContainer from '../components/itemListContainer/ItemListContainer'
import Seo from '../components/seo/Seo'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <Seo
        title="Inicio"
        description="Descubrí lo mejor en tecnología, accesorios y hogar. Los mejores precios con envío a todo el país."
      />
      {/* Hero */}
      <section className="hero">
        <div className="hero__content">
          <span className="hero__badge">✨ Nuevos productos cada semana</span>
          <h1 className="hero__title">
            Descubrí lo mejor<br />
            <span className="hero__title-gradient">en tecnología</span>
          </h1>
          <p className="hero__subtitle">
            Los mejores productos, los mejores precios. Calidad garantizada con envío a todo el país.
          </p>
          <div className="hero__actions">
            <Link to="/productos" className="hero__btn hero__btn--primary">
              Ver catálogo
            </Link>
            <Link to="/productos" className="hero__btn hero__btn--secondary">
              Explorar categorías
            </Link>
          </div>
        </div>
        <div className="hero__bg" />
      </section>

      {/* Destacados */}
      <section className="home__featured">
        <div className="home__container">
          <h2 className="home__section-title">🔥 Productos destacados</h2>
          <ItemListContainer />
        </div>
      </section>
    </div>
  )
}

export default Home
