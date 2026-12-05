/**
 * Tabla genérica.
 *
 * @param {object} props
 * @param {{clave: string, titulo: string, render?: Function}[]} props.columnas - Definición de columnas;
 *   `render(fila)` permite personalizar el contenido de la celda.
 * @param {object[]} props.filas - Registros a mostrar (cada uno con un `id`).
 * @param {Function} [props.acciones] - Recibe la fila y devuelve los botones de la última columna.
 */
export default function Table({ columnas, filas, acciones }) {
  return (
    <div className="tabla-contenedor">
      <table>
        <thead>
          <tr>
            {columnas.map((columna) => (
              <th key={columna.clave}>{columna.titulo}</th>
            ))}
            {acciones && <th>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila) => (
            <tr key={fila.id}>
              {columnas.map((columna) => (
                <td key={columna.clave}>
                  {columna.render ? columna.render(fila) : fila[columna.clave]}
                </td>
              ))}
              {acciones && <td className="acciones">{acciones(fila)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
