import { useState, useEffect, useMemo } from 'react'
import { Container, Row, Col, Alert, Form, InputGroup, Pagination } from 'react-bootstrap'
import { FaSearch } from 'react-icons/fa'
import Item from '../item/Item'
import { getProductos } from '../../firebase/productosService'
import './ItemListContainer.css'

// showSearch: muestra la barra de búsqueda en tiempo real.
// pageSize: si se pasa, activa el paginador con esa cantidad por página.
const ItemListContainer = ({ categoria, showSearch = false, pageSize = null }) => {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [pagina, setPagina] = useState(1)

  useEffect(() => {
    setLoading(true)
    setError('')
    getProductos()
      .then((data) => {
        const filtrados = categoria
          ? data.filter((p) => p.categoria === categoria)
          : data
        setProductos(filtrados)
      })
      .catch((err) => {
        console.error('Error al cargar productos:', err)
        setError('No pudimos cargar los productos. Intentá de nuevo más tarde.')
      })
      .finally(() => setLoading(false))
  }, [categoria])

  // Filtra por el texto de búsqueda (nombre o descripción), en tiempo real
  const productosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return productos
    return productos.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion?.toLowerCase().includes(q)
    )
  }, [productos, busqueda])

  // Al buscar, volvemos siempre a la primera página
  const handleBuscar = (e) => {
    setBusqueda(e.target.value)
    setPagina(1)
  }

  // Aplica la paginación (si corresponde)
  const totalPaginas = pageSize ? Math.ceil(productosFiltrados.length / pageSize) : 1
  const productosPagina = useMemo(() => {
    if (!pageSize) return productosFiltrados
    const inicio = (pagina - 1) * pageSize
    return productosFiltrados.slice(inicio, inicio + pageSize)
  }, [productosFiltrados, pageSize, pagina])

  if (loading) {
    return (
      <div className="item-list__loading">
        <div className="item-list__spinner" />
        <p>Cargando productos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="danger" className="my-4 text-center">
        {error}
      </Alert>
    )
  }

  return (
    <section className="item-list">
      {showSearch && (
        <div className="item-list__search">
          <InputGroup>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              type="search"
              placeholder="Buscar productos por nombre..."
              value={busqueda}
              onChange={handleBuscar}
              aria-label="Buscar productos"
            />
          </InputGroup>
        </div>
      )}

      {productosFiltrados.length === 0 ? (
        <div className="item-list__empty">
          <span>📦</span>
          <p>
            {busqueda
              ? `No encontramos productos para "${busqueda}".`
              : 'No hay productos en esta categoría.'}
          </p>
        </div>
      ) : (
        <>
          <Container fluid className="px-0">
            <Row className="g-4">
              {productosPagina.map((producto) => (
                <Col key={producto.id} xs={12} sm={6} md={4} lg={3} className="d-flex">
                  <Item {...producto} />
                </Col>
              ))}
            </Row>
          </Container>

          {pageSize && totalPaginas > 1 && (
            <Pagination className="justify-content-center mt-4">
              <Pagination.Prev
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
              />
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                <Pagination.Item
                  key={n}
                  active={n === pagina}
                  onClick={() => setPagina(n)}
                >
                  {n}
                </Pagination.Item>
              ))}
              <Pagination.Next
                onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
              />
            </Pagination>
          )}
        </>
      )}
    </section>
  )
}

export default ItemListContainer
