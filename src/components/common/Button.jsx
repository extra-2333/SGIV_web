/**
 * Botón reutilizable.
 *
 * @param {object} props
 * @param {'primary'|'secondary'|'danger'} [props.variante] - Estilo visual del botón.
 * @param {string} [props.type] - Tipo HTML del botón (button o submit).
 * @param {boolean} [props.disabled] - Deshabilita el botón.
 * @param {Function} [props.onClick] - Evento que se ejecuta al hacer clic.
 */
export default function Button({
  children,
  variante = 'primary',
  type = 'button',
  disabled = false,
  onClick,
}) {
  return (
    <button type={type} className={`btn btn-${variante}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
