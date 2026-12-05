import { useState } from 'react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { CATEGORIAS, validarProducto } from '../../services/productService';

/** Valores iniciales de un formulario vacío. */
const FORMULARIO_VACIO = { nombre: '', referencia: '', categoria: '', precio: '', cantidad: '' };

/**
 * Formulario para registrar un producto nuevo o modificar uno existente.
 *
 * Valida los datos en pantalla antes de enviarlos (RNF07: integridad de los datos).
 *
 * @param {object} props
 * @param {object} [props.producto] - Producto a editar; si no se envía, el formulario registra uno nuevo.
 * @param {object[]} props.productos - Productos existentes, para detectar referencias duplicadas.
 * @param {Function} props.onGuardar - Recibe los datos válidos del formulario (async).
 * @param {Function} props.onCancelar - Cierra el formulario sin guardar.
 */
export default function ProductForm({ producto, productos, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(
    producto
      ? {
          nombre: producto.nombre,
          referencia: producto.referencia,
          categoria: producto.categoria,
          precio: String(producto.precio),
          cantidad: String(producto.cantidad),
        }
      : FORMULARIO_VACIO
  );
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  /** Actualiza el campo modificado y limpia su error. */
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
    setErrores((anterior) => ({ ...anterior, [name]: undefined }));
  };

  /** Valida y, si no hay errores, entrega los datos al componente padre. */
  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    const erroresEncontrados = validarProducto(datos, productos, producto?.id ?? null);
    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados);
      return;
    }
    setGuardando(true);
    await onGuardar(datos);
    setGuardando(false);
  };

  return (
    <form className="tarjeta" onSubmit={manejarEnvio} noValidate>
      <h2>{producto ? 'Editar producto' : 'Registrar producto'}</h2>
      <Input
        nombre="nombre"
        etiqueta="Nombre"
        valor={datos.nombre}
        onChange={manejarCambio}
        error={errores.nombre}
      />
      <Input
        nombre="referencia"
        etiqueta="Referencia"
        valor={datos.referencia}
        onChange={manejarCambio}
        error={errores.referencia}
      />
      <Select
        nombre="categoria"
        etiqueta="Categoría"
        valor={datos.categoria}
        opciones={CATEGORIAS}
        onChange={manejarCambio}
        error={errores.categoria}
      />
      <Input
        nombre="precio"
        etiqueta="Precio unitario (COP)"
        valor={datos.precio}
        onChange={manejarCambio}
        error={errores.precio}
        inputMode="decimal"
      />
      <Input
        nombre="cantidad"
        etiqueta="Cantidad disponible"
        valor={datos.cantidad}
        onChange={manejarCambio}
        error={errores.cantidad}
        inputMode="numeric"
      />
      <div className="acciones">
        <Button variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Button>
        <Button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </Button>
      </div>
    </form>
  );
}
