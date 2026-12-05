import { useEffect, useState } from 'react';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import Notification from '../../components/common/Notification';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
} from '../../services/productService';
import ProductDetails from './ProductDetails';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

/**
 * Contenedor del módulo de productos.
 *
 * Guarda el estado (productos, vista activa, búsqueda y mensajes) y coordina
 * ProductList, ProductForm y ProductDetails. No contiene lógica de datos: la
 * delega en productService.
 */
export default function ProductsPage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [vista, setVista] = useState('lista'); // 'lista' | 'formulario' | 'detalle'
  const [seleccionado, setSeleccionado] = useState(null);
  const [porEliminar, setPorEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  /** Carga los productos al mostrar el módulo por primera vez. */
  useEffect(() => {
    let activo = true;
    listarProductos()
      .then((lista) => activo && setProductos(lista))
      .catch((error) => activo && setMensaje({ tipo: 'error', texto: error.message }))
      .finally(() => activo && setCargando(false));
    // Evita actualizar el estado si el componente se desmonta antes de terminar la carga.
    return () => {
      activo = false;
    };
  }, []);

  /** Vuelve a consultar el listado y regresa a la vista de lista. */
  const recargarYVolver = async () => {
    setProductos(await listarProductos());
    setSeleccionado(null);
    setVista('lista');
  };

  /** Registra o actualiza según haya un producto seleccionado. */
  const guardar = async (datos) => {
    try {
      if (seleccionado) {
        await actualizarProducto(seleccionado.id, datos);
        setMensaje({ tipo: 'exito', texto: 'Producto actualizado correctamente' });
      } else {
        await crearProducto(datos);
        setMensaje({ tipo: 'exito', texto: 'Producto registrado correctamente' });
      }
      await recargarYVolver();
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    }
  };

  /** Elimina el producto confirmado en la ventana emergente. */
  const confirmarEliminacion = async () => {
    try {
      await eliminarProducto(porEliminar.id);
      setMensaje({ tipo: 'exito', texto: 'Producto eliminado correctamente' });
      setProductos(await listarProductos());
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setPorEliminar(null);
    }
  };

  /** Abre una vista limpiando el mensaje anterior. */
  const abrir = (nuevaVista, producto = null) => {
    setMensaje(null);
    setSeleccionado(producto);
    setVista(nuevaVista);
  };

  // Filtro de búsqueda por nombre, referencia o categoría (sin distinguir mayúsculas).
  const texto = busqueda.trim().toLowerCase();
  const filtrados = productos.filter((p) =>
    [p.nombre, p.referencia, p.categoria].some((campo) => campo.toLowerCase().includes(texto))
  );

  if (cargando) return <Loader />;

  return (
    <div>
      {mensaje && <Notification tipo={mensaje.tipo} mensaje={mensaje.texto} />}

      {vista === 'lista' && (
        <ProductList
          productos={filtrados}
          busqueda={busqueda}
          onBuscar={setBusqueda}
          onNuevo={() => abrir('formulario')}
          onVer={(p) => abrir('detalle', p)}
          onEditar={(p) => abrir('formulario', p)}
          onEliminar={setPorEliminar}
        />
      )}
      {vista === 'formulario' && (
        <ProductForm
          producto={seleccionado}
          productos={productos}
          onGuardar={guardar}
          onCancelar={() => abrir('lista')}
        />
      )}
      {vista === 'detalle' && (
        <ProductDetails producto={seleccionado} onVolver={() => abrir('lista')} />
      )}

      {porEliminar && (
        <Modal
          titulo="Eliminar producto"
          mensaje={`¿Desea eliminar "${porEliminar.nombre}"? Esta acción no se puede deshacer.`}
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setPorEliminar(null)}
        />
      )}
    </div>
  );
}
