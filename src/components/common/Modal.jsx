import Button from './Button';

/**
 * Ventana de confirmación.
 *
 * @param {object} props
 * @param {string} props.titulo - Título de la ventana.
 * @param {string} props.mensaje - Texto explicativo.
 * @param {Function} props.onConfirmar - Se ejecuta al confirmar la acción.
 * @param {Function} props.onCancelar - Se ejecuta al cancelar o cerrar.
 */
export default function Modal({ titulo, mensaje, onConfirmar, onCancelar }) {
  return (
    <div className="modal-fondo" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <h3 id="modal-titulo">{titulo}</h3>
        <p>{mensaje}</p>
        <div className="acciones">
          <Button variante="secondary" onClick={onCancelar}>
            Cancelar
          </Button>
          <Button variante="danger" onClick={onConfirmar}>
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  );
}
