/**
 * Servicio de productos del SGIV.
 *
 * Separa la interfaz (React) de la lógica de datos, como se definió en la
 * propuesta de componentes (carpeta services). Mientras no exista una API
 * conectada a MySQL, los datos se guardan en localStorage; todas las
 * funciones devuelven promesas para que, al integrar la API, solo haya que
 * reemplazar el cuerpo de cada una por una llamada fetch.
 */

/** Categorías disponibles (las mismas del script de base de datos del SGIV). */
export const CATEGORIAS = ['Bebidas', 'Snacks', 'Dulces', 'Café'];

const CLAVE_ALMACENAMIENTO = 'sgiv_productos';
const LONGITUD_MAXIMA_NOMBRE = 200;
const RETARDO_SIMULADO_MS = 300;

/** Productos de ejemplo que se cargan la primera vez. */
const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: 'Agua mineral 600 ml',
    referencia: 'BEB-001',
    categoria: 'Bebidas',
    precio: 1200,
    cantidad: 50,
  },
  {
    id: 2,
    nombre: 'Chips clásicas',
    referencia: 'SNK-001',
    categoria: 'Snacks',
    precio: 2800,
    cantidad: 30,
  },
  {
    id: 3,
    nombre: 'Café premium 250 g',
    referencia: 'CAF-001',
    categoria: 'Café',
    precio: 12900,
    cantidad: 12,
  },
];

/**
 * Valida los datos de un producto (requisito RF01 e historia de usuario HU01).
 *
 * @param {object} datos - Datos del formulario (nombre, referencia, categoria, precio, cantidad).
 * @param {object[]} existentes - Productos ya registrados, para detectar referencias duplicadas.
 * @param {number|null} idActual - Id del producto que se edita; se ignora al buscar duplicados.
 * @returns {object} Mapa campo -> mensaje de error. Vacío si los datos son válidos.
 */
export function validarProducto(datos, existentes = [], idActual = null) {
  const errores = {};
  const nombre = String(datos.nombre ?? '').trim();
  const referencia = String(datos.referencia ?? '').trim();

  if (!nombre) {
    errores.nombre = 'El nombre es obligatorio';
  } else if (nombre.length > LONGITUD_MAXIMA_NOMBRE) {
    errores.nombre = `El nombre no puede superar ${LONGITUD_MAXIMA_NOMBRE} caracteres`;
  }

  if (!referencia) {
    errores.referencia = 'La referencia es obligatoria';
  } else if (
    existentes.some(
      (p) => p.id !== idActual && p.referencia.toLowerCase() === referencia.toLowerCase()
    )
  ) {
    // Criterio de aceptación de HU01: no se permiten productos duplicados.
    errores.referencia = 'Ya existe un producto con esa referencia';
  }

  if (!CATEGORIAS.includes(datos.categoria)) {
    errores.categoria = 'Seleccione una categoría';
  }

  const precio = Number(String(datos.precio ?? '').replace(',', '.'));
  if (String(datos.precio ?? '').trim() === '' || Number.isNaN(precio)) {
    errores.precio = 'El precio debe ser un número válido';
  } else if (precio < 0) {
    errores.precio = 'El precio no puede ser negativo';
  }

  const cantidad = Number(datos.cantidad);
  if (String(datos.cantidad ?? '').trim() === '' || !Number.isInteger(cantidad)) {
    errores.cantidad = 'La cantidad debe ser un número entero';
  } else if (cantidad < 0) {
    errores.cantidad = 'La cantidad no puede ser negativa';
  }

  return errores;
}

/** Convierte los datos del formulario en un producto con tipos y espacios depurados. */
function normalizar(datos) {
  return {
    nombre: String(datos.nombre).trim(),
    referencia: String(datos.referencia).trim(),
    categoria: datos.categoria,
    precio: Number(String(datos.precio).replace(',', '.')),
    cantidad: Number(datos.cantidad),
  };
}

/** Lee la lista guardada; si no existe o está dañada, usa los productos iniciales. */
function leerProductos() {
  try {
    const texto = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (texto) return JSON.parse(texto);
  } catch {
    // Datos corruptos o almacenamiento no disponible: se reinicia con los de ejemplo.
  }
  guardarProductos(PRODUCTOS_INICIALES);
  return [...PRODUCTOS_INICIALES];
}

/** Guarda la lista completa de productos. */
function guardarProductos(productos) {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(productos));
  } catch {
    throw new Error('No fue posible guardar los datos en el navegador');
  }
}

/** Simula la latencia de una API para que la interfaz muestre el indicador de carga. */
const esperar = () => new Promise((resolver) => setTimeout(resolver, RETARDO_SIMULADO_MS));

/** Devuelve todos los productos ordenados por nombre. */
export async function listarProductos() {
  await esperar();
  return leerProductos().sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

/**
 * Registra un producto nuevo.
 * @throws {Error} Con la propiedad `errores` si los datos no son válidos.
 */
export async function crearProducto(datos) {
  await esperar();
  const productos = leerProductos();
  const errores = validarProducto(datos, productos);
  if (Object.keys(errores).length > 0)
    throw Object.assign(new Error('Datos inválidos'), { errores });

  const siguienteId = productos.reduce((mayor, p) => Math.max(mayor, p.id), 0) + 1;
  const nuevo = { id: siguienteId, ...normalizar(datos) };
  guardarProductos([...productos, nuevo]);
  return nuevo;
}

/**
 * Actualiza un producto existente.
 * @throws {Error} Con la propiedad `errores` si los datos no son válidos, o si el producto no existe.
 */
export async function actualizarProducto(id, datos) {
  await esperar();
  const productos = leerProductos();
  if (!productos.some((p) => p.id === id)) throw new Error('El producto ya no existe');

  const errores = validarProducto(datos, productos, id);
  if (Object.keys(errores).length > 0)
    throw Object.assign(new Error('Datos inválidos'), { errores });

  const actualizado = { id, ...normalizar(datos) };
  guardarProductos(productos.map((p) => (p.id === id ? actualizado : p)));
  return actualizado;
}

/**
 * Elimina un producto.
 * @throws {Error} Si el producto no existe.
 */
export async function eliminarProducto(id) {
  await esperar();
  const productos = leerProductos();
  if (!productos.some((p) => p.id === id)) throw new Error('El producto ya no existe');
  guardarProductos(productos.filter((p) => p.id !== id));
}
