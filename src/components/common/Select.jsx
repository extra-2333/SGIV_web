/**
 * Lista desplegable con etiqueta y mensaje de error.
 *
 * @param {object} props
 * @param {string} props.nombre - Nombre e id del campo.
 * @param {string} props.etiqueta - Texto de la etiqueta.
 * @param {string} props.valor - Opción seleccionada.
 * @param {string[]} props.opciones - Lista de opciones disponibles.
 * @param {Function} props.onChange - Evento onChange del campo.
 * @param {string} [props.error] - Mensaje de error.
 */
export default function Select({ nombre, etiqueta, valor, opciones, onChange, error }) {
  return (
    <div className="campo">
      <label htmlFor={nombre}>{etiqueta}</label>
      <select
        id={nombre}
        name={nombre}
        value={valor}
        onChange={onChange}
        aria-invalid={Boolean(error)}
      >
        <option value="">Seleccione...</option>
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {opcion}
          </option>
        ))}
      </select>
      {error && <span className="campo-error">{error}</span>}
    </div>
  );
}
