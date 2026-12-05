/**
 * Campo de texto con etiqueta y mensaje de error.
 *
 * @param {object} props
 * @param {string} props.nombre - Nombre e id del campo (se usa para enlazar la etiqueta).
 * @param {string} props.etiqueta - Texto visible de la etiqueta.
 * @param {string} props.valor - Valor actual del campo.
 * @param {Function} props.onChange - Evento onChange del campo.
 * @param {string} [props.error] - Mensaje de error a mostrar bajo el campo.
 */
export default function Input({
  nombre,
  etiqueta,
  valor,
  onChange,
  error,
  type = 'text',
  ...resto
}) {
  return (
    <div className="campo">
      <label htmlFor={nombre}>{etiqueta}</label>
      <input
        id={nombre}
        name={nombre}
        type={type}
        value={valor}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        {...resto}
      />
      {error && <span className="campo-error">{error}</span>}
    </div>
  );
}
