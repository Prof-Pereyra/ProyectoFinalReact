import { Modal, Button, Spinner } from 'react-bootstrap'
import { FaExclamationTriangle } from 'react-icons/fa'

// Modal genérico de confirmación (se usa antes de eliminar un producto)
const ConfirmModal = ({
  show,
  onHide,
  onConfirm,
  title = 'Confirmar acción',
  message = '¿Estás seguro?',
  confirmText = 'Confirmar',
  loading = false,
}) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title className="d-flex align-items-center gap-2 h5 mb-0">
        <FaExclamationTriangle className="text-warning" />
        {title}
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>{message}</Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onHide} disabled={loading}>
        Cancelar
      </Button>
      <Button variant="danger" onClick={onConfirm} disabled={loading}>
        {loading ? <Spinner size="sm" animation="border" /> : confirmText}
      </Button>
    </Modal.Footer>
  </Modal>
)

export default ConfirmModal
