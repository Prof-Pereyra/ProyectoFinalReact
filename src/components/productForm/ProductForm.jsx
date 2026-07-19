import { useState } from 'react'
import { Modal, Form, Button, Row, Col, Spinner, Alert } from 'react-bootstrap'

const ESTADO_INICIAL = {
  nombre: '',
  precio: '',
  categoria: '',
  stock: '',
  rating: '',
  descripcion: '',
  imagen: '',
}

const categorias = ['electronica', 'accesorios', 'hogar']

// Arma el estado inicial del formulario a partir del producto recibido
const estadoDesdeProducto = (producto) =>
  producto
    ? {
        nombre: producto.nombre ?? '',
        precio: producto.precio ?? '',
        categoria: producto.categoria ?? '',
        stock: producto.stock ?? '',
        rating: producto.rating ?? '',
        descripcion: producto.descripcion ?? '',
        imagen: producto.imagen ?? '',
      }
    : ESTADO_INICIAL

// Modal con formulario controlado para crear o editar un producto.
// Si recibe `producto`, funciona en modo edición; si no, en modo alta.
const ProductForm = ({ show, onHide, onSubmit, producto, loading }) => {
  // El modal se monta al abrirse, así que el estado arranca ya con los datos correctos
  const [form, setForm] = useState(() => estadoDesdeProducto(producto))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')

  const esEdicion = !!producto

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Validaciones del lado del cliente
  const validar = () => {
    const errs = {}
    if (!form.nombre.trim()) errs.nombre = 'El nombre es obligatorio.'
    if (form.precio === '' || Number(form.precio) <= 0)
      errs.precio = 'El precio debe ser mayor a 0.'
    if (!form.categoria) errs.categoria = 'Elegí una categoría.'
    if (form.stock === '' || Number(form.stock) < 0)
      errs.stock = 'El stock no puede ser negativo.'
    if (form.rating !== '' && (Number(form.rating) < 0 || Number(form.rating) > 5))
      errs.rating = 'El rating debe estar entre 0 y 5.'
    if (!form.descripcion.trim()) errs.descripcion = 'La descripción es obligatoria.'
    if (!form.imagen.trim()) errs.imagen = 'La URL de la imagen es obligatoria.'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorGeneral('')
    const errs = validar()
    setErrores(errs)
    if (Object.keys(errs).length > 0) return

    // Convierte los campos numéricos antes de guardar
    const datos = {
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      categoria: form.categoria,
      stock: Number(form.stock),
      rating: form.rating === '' ? 0 : Number(form.rating),
      descripcion: form.descripcion.trim(),
      imagen: form.imagen.trim(),
    }

    try {
      await onSubmit(datos)
    } catch {
      setErrorGeneral('No se pudo guardar el producto. Intentá de nuevo.')
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="h5 mb-0">
          {esEdicion ? 'Editar producto' : 'Agregar producto'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Body>
          {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

          <Form.Group className="mb-3" controlId="formNombre">
            <Form.Label>Nombre *</Form.Label>
            <Form.Control
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              isInvalid={!!errores.nombre}
              placeholder="Ej: Auriculares Bluetooth"
            />
            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
          </Form.Group>

          <Row>
            <Col md={4}>
              <Form.Group className="mb-3" controlId="formPrecio">
                <Form.Label>Precio *</Form.Label>
                <Form.Control
                  type="number"
                  name="precio"
                  value={form.precio}
                  onChange={handleChange}
                  isInvalid={!!errores.precio}
                  min="0"
                  placeholder="0"
                />
                <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3" controlId="formStock">
                <Form.Label>Stock *</Form.Label>
                <Form.Control
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  isInvalid={!!errores.stock}
                  min="0"
                  placeholder="0"
                />
                <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3" controlId="formRating">
                <Form.Label>Rating (0-5)</Form.Label>
                <Form.Control
                  type="number"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  isInvalid={!!errores.rating}
                  min="0"
                  max="5"
                  step="0.1"
                  placeholder="0"
                />
                <Form.Control.Feedback type="invalid">{errores.rating}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="formCategoria">
            <Form.Label>Categoría *</Form.Label>
            <Form.Select
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              isInvalid={!!errores.categoria}
            >
              <option value="">Elegí una categoría...</option>
              {categorias.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formImagen">
            <Form.Label>URL de la imagen *</Form.Label>
            <Form.Control
              name="imagen"
              value={form.imagen}
              onChange={handleChange}
              isInvalid={!!errores.imagen}
              placeholder="https://..."
            />
            <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-2" controlId="formDescripcion">
            <Form.Label>Descripción *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              isInvalid={!!errores.descripcion}
              placeholder="Descripción del producto..."
            />
            <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? <Spinner size="sm" animation="border" /> : esEdicion ? 'Guardar cambios' : 'Agregar'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default ProductForm
