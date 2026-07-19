import { useState, useEffect } from 'react'
import { Container, Table, Button, Spinner, Alert, Badge } from 'react-bootstrap'
import { FaPlus, FaEdit, FaTrash, FaBoxOpen, FaDownload } from 'react-icons/fa'
import {
  getProductos,
  addProducto,
  updateProducto,
  deleteProducto,
} from '../firebase/productosService'
import ProductForm from '../components/productForm/ProductForm'
import ConfirmModal from '../components/confirmModal/ConfirmModal'
import Seo from '../components/seo/Seo'
import productosSeed from '../data/productos.json'

const Admin = () => {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Estado del formulario (alta/edición)
  const [showForm, setShowForm] = useState(false)
  const [editando, setEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)

  // Estado del modal de borrado
  const [aEliminar, setAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)

  const [seeding, setSeeding] = useState(false)

  const cargarProductos = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getProductos()
      setProductos(data)
    } catch (err) {
      console.error(err)
      setError('No se pudieron cargar los productos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarProductos()
  }, [])

  // Abrir formulario en modo alta
  const handleNuevo = () => {
    setEditando(null)
    setShowForm(true)
  }

  // Abrir formulario en modo edición
  const handleEditar = (producto) => {
    setEditando(producto)
    setShowForm(true)
  }

  // Crear o actualizar según el modo
  const handleGuardar = async (datos) => {
    setGuardando(true)
    try {
      if (editando) {
        await updateProducto(editando.id, datos)
      } else {
        await addProducto(datos)
      }
      setShowForm(false)
      setEditando(null)
      await cargarProductos()
    } finally {
      setGuardando(false)
    }
  }

  // Confirmar borrado
  const handleEliminar = async () => {
    if (!aEliminar) return
    setEliminando(true)
    try {
      await deleteProducto(aEliminar.id)
      setAEliminar(null)
      await cargarProductos()
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar el producto.')
    } finally {
      setEliminando(false)
    }
  }

  // Carga inicial: sube los productos de ejemplo a Firestore
  const handleSeed = async () => {
    setSeeding(true)
    setError('')
    try {
      // Sube solo los campos del producto: el id lo genera Firestore
      await Promise.all(
        productosSeed.map((p) =>
          addProducto({
            nombre: p.nombre,
            precio: p.precio,
            categoria: p.categoria,
            descripcion: p.descripcion,
            imagen: p.imagen,
            stock: p.stock,
            rating: p.rating,
          })
        )
      )
      await cargarProductos()
    } catch (err) {
      console.error(err)
      setError('No se pudo cargar el catálogo inicial.')
    } finally {
      setSeeding(false)
    }
  }

  const precioFmt = (p) =>
    p.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 })

  return (
    <Container className="py-5">
      <Seo title="Gestión de productos" />
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h1 className="h3 fw-bold d-flex align-items-center gap-2 mb-0">
          <FaBoxOpen className="text-primary" /> Gestión de productos
        </h1>
        <Button
          variant="primary"
          onClick={handleNuevo}
          className="d-flex align-items-center gap-2"
        >
          <FaPlus /> Agregar producto
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="text-muted mt-2">Cargando productos...</p>
        </div>
      ) : productos.length === 0 ? (
        <div className="text-center py-5 border rounded bg-light">
          <p className="text-muted mb-3">Todavía no hay productos en Firestore.</p>
          <Button
            variant="outline-primary"
            onClick={handleSeed}
            disabled={seeding}
            className="d-inline-flex align-items-center gap-2"
          >
            {seeding ? <Spinner size="sm" animation="border" /> : <FaDownload />}
            Cargar catálogo inicial (6 productos)
          </Button>
        </div>
      ) : (
        <div className="table-responsive">
          <Table hover variant="dark" className="align-middle">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img
                      src={p.imagen}
                      alt={p.nombre}
                      width={48}
                      height={48}
                      style={{ objectFit: 'cover', borderRadius: 8 }}
                    />
                  </td>
                  <td>{p.nombre}</td>
                  <td>
                    <Badge bg="secondary">{p.categoria}</Badge>
                  </td>
                  <td>{precioFmt(p.precio)}</td>
                  <td>{p.stock}</td>
                  <td className="text-end">
                    <Button
                      size="sm"
                      variant="outline-primary"
                      className="me-2"
                      onClick={() => handleEditar(p)}
                      title="Editar"
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => setAEliminar(p)}
                      title="Eliminar"
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {/* Modal de alta / edición (se monta al abrirse) */}
      {showForm && (
        <ProductForm
          show={showForm}
          onHide={() => {
            setShowForm(false)
            setEditando(null)
          }}
          onSubmit={handleGuardar}
          producto={editando}
          loading={guardando}
        />
      )}

      {/* Modal de confirmación de borrado */}
      <ConfirmModal
        show={!!aEliminar}
        onHide={() => setAEliminar(null)}
        onConfirm={handleEliminar}
        title="Eliminar producto"
        message={`¿Seguro que querés eliminar "${aEliminar?.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        loading={eliminando}
      />
    </Container>
  )
}

export default Admin
