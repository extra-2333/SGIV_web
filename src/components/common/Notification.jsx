/**
 * Mensaje de confirmación o error para informar el resultado de una operación.
 *
 * @param {object} props
 * @param {'exito'|'error'} props.tipo - Tipo de mensaje.
 * @param {string} props.mensaje - Texto a mostrar.
 */
export default function Notification({ tipo, mensaje }) {
  return (
    <div className={`notificacion notificacion-${tipo}`} role="status">
      {mensaje}
    </div>
  );
}
