import { Container, Card, Button } from 'react-bootstrap'
import { useNavigate, Link } from 'react-router-dom'
import { FaUserCircle, FaSignOutAlt, FaBoxOpen } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import Seo from '../components/seo/Seo'

const Profile = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <Container className="py-5" style={{ maxWidth: 560 }}>
      <Seo title="Mi perfil" />
      <Card className="shadow-sm border-0 text-center">
        <Card.Body className="p-4 p-md-5">
          <FaUserCircle size={72} className="text-primary mb-3" />
          <h1 className="h4 fw-bold mb-1">
            {user?.displayName || 'Mi perfil'}
          </h1>
          <p className="text-muted mb-4">{user?.email}</p>

          <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
            <Button as={Link} to="/admin" variant="primary" className="d-flex align-items-center justify-content-center gap-2">
              <FaBoxOpen /> Gestionar productos
            </Button>
            <Button variant="outline-danger" onClick={handleLogout} className="d-flex align-items-center justify-content-center gap-2">
              <FaSignOutAlt /> Cerrar sesión
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Profile
