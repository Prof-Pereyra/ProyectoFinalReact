import { Link } from 'react-router-dom'
import { FaUserCircle, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa'
import CartWidget from '../cartWidget/CartWidget'
import { useAuth } from '../../context/AuthContext'
import './Header.css'

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">⚡</span>
          <span className="header__logo-text">Malvilu</span>
        </Link>

        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><Link to="/" className="header__nav-link">Inicio</Link></li>
            <li><Link to="/productos" className="header__nav-link">Productos</Link></li>
            {isAuthenticated && (
              <li><Link to="/admin" className="header__nav-link">Gestión</Link></li>
            )}
          </ul>
        </nav>

        <div className="header__actions">
          {isAuthenticated ? (
            <>
              <Link to="/perfil" className="header__user" title="Mi perfil">
                <FaUserCircle />
                <span className="header__user-name">
                  {user?.displayName || 'Mi perfil'}
                </span>
              </Link>
              <button onClick={logout} className="header__auth-btn" title="Cerrar sesión">
                <FaSignOutAlt />
              </button>
            </>
          ) : (
            <Link to="/login" className="header__auth-btn header__auth-btn--login" title="Iniciar sesión">
              <FaSignInAlt />
              <span>Ingresar</span>
            </Link>
          )}
          <CartWidget />
        </div>
      </div>
    </header>
  )
}

export default Header
