/**
 * Barra de búsqueda. El texto lo controla el componente padre.
 *
 * @param {object} props
 * @param {string} props.valor - Texto actual de búsqueda.
 * @param {Function} props.onChange - Recibe el nuevo texto cada vez que el usuario escribe.
 */
export default function SearchBar({ valor, onChange, placeholder = 'Buscar...' }) {
  return (
    <input
      type="search"
      className="buscador"
      value={valor}
      placeholder={placeholder}
      aria-label={placeholder}
      onChange={(evento) => onChange(evento.target.value)}
    />
  );
}
