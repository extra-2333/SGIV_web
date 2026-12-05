import Button from '../../components/common/Button';
import { formatearPrecio } from './formato';

/**
 * Muestra el detalle de un producto sin permitir editarlo.
 *
 * @param {object} props
 * @param {object} props.producto - Producto seleccionado.
 * @param {Function} props.onVolver - Regresa al listado.
 */
export default function ProductDetails({ producto, onVolver }) {
  return (
    <section className="tarjeta">
      <h2>{producto.nombre}</h2>
      <dl className="detalle">
        <dt>Referencia</dt>
        <dd>{producto.referencia}</dd>
        <dt>Categoría</dt>
        <dd>{producto.categoria}</dd>
        <dt>Precio unitario</dt>
        <dd>{formatearPrecio(producto.precio)}</dd>
        <dt>Cantidad disponible</dt>
        <dd>{producto.cantidad}</dd>
      </dl>
      <div className="acciones">
        <Button variante="secondary" onClick={onVolver}>
          Volver al listado
        </Button>
      </div>
    </section>
  );
}
