import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Table from '../../components/common/Table';
import { formatearPrecio } from './formato';

/** Columnas del listado de productos (RF03: consulta de productos). */
const COLUMNAS = [
  { clave: 'referencia', titulo: 'Referencia' },
  { clave: 'nombre', titulo: 'Nombre' },
  { clave: 'categoria', titulo: 'Categoría' },
  { clave: 'precio', titulo: 'Precio', render: (p) => formatearPrecio(p.precio) },
  { clave: 'cantidad', titulo: 'Cantidad' },
];

/**
 * Listado de productos con búsqueda por nombre, referencia o categoría.
 *
 * @param {object} props
 * @param {object[]} props.productos - Productos ya filtrados que se muestran.
 * @param {string} props.busqueda - Texto actual del buscador.
 * @param {Function} props.onBuscar - Recibe el nuevo texto de búsqueda.
 * @param {Function} props.onNuevo - Abre el formulario de registro.
 * @param {Function} props.onVer - Recibe un producto para ver su detalle.
 * @param {Function} props.onEditar - Recibe un producto para editarlo.
 * @param {Function} props.onEliminar - Recibe un producto para solicitar su eliminación.
 */
export default function ProductList({
  productos,
  busqueda,
  onBuscar,
  onNuevo,
  onVer,
  onEditar,
  onEliminar,
}) {
  return (
    <section>
      <div className="barra-herramientas">
        <SearchBar
          valor={busqueda}
          onChange={onBuscar}
          placeholder="Buscar por nombre, referencia o categoría"
        />
        <Button onClick={onNuevo}>Registrar producto</Button>
      </div>

      {productos.length === 0 ? (
        <p className="vacio">No se encontraron productos.</p>
      ) : (
        <Table
          columnas={COLUMNAS}
          filas={productos}
          acciones={(producto) => (
            <>
              <Button variante="secondary" onClick={() => onVer(producto)}>
                Ver
              </Button>
              <Button variante="secondary" onClick={() => onEditar(producto)}>
                Editar
              </Button>
              <Button variante="danger" onClick={() => onEliminar(producto)}>
                Eliminar
              </Button>
            </>
          )}
        />
      )}
    </section>
  );
}
