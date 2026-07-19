import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { getAuthErrorMessage } from '../firebase/authErrors'
import Seo from '../components/seo/Seo'

const Register = () => {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validaciones del lado del cliente
    if (nombre.trim().length < 2) {
      return setError('Ingresá tu nombre (mínimo 2 caracteres).')
    }
    if (password.length < 6) {
      return setError('La contraseña debe tener al menos 6 caracteres.')
    }
    if (password !== password2) {
      return setError('Las contraseñas no coinciden.')
    }

    setLoading(true)
    try {
      await register(email, password, nombre.trim())
      navigate('/', { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err.code))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="py-5" style={{ maxWidth: 460 }}>
      <Seo title="Crear cuenta" />
      <Card className="shadow-sm border-0">
        <Card.Body className="p-4 p-md-5">
          <h1 className="h3 fw-bold text-center mb-4">Crear cuenta</h1>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="regNombre">
              <Form.Label>
                <FaUser className="me-2" />
                Nombre
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="regEmail">
              <Form.Label>
                <FaEnvelope className="me-2" />
                Correo electrónico
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="regPassword">
              <Form.Label>
                <FaLock className="me-2" />
                Contraseña
              </Form.Label>
              <Form.Control
                type="password"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="regPassword2">
              <Form.Label>
                <FaLock className="me-2" />
                Repetir contraseña
              </Form.Label>
              <Form.Control
                type="password"
                placeholder="Repetí la contraseña"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="w-100 d-flex align-items-center justify-content-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <Spinner size="sm" animation="border" />
              ) : (
                <>
                  <FaUserPlus /> Registrarme
                </>
              )}
            </Button>
          </Form>

          <p className="text-center text-muted mt-4 mb-0">
            ¿Ya tenés cuenta?{' '}
            <Link to="/login" className="fw-semibold text-decoration-none">
              Iniciá sesión
            </Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Register
