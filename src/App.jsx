import ProductsPage from './modules/products/ProductsPage';

/** Componente principal: define el encabezado común y muestra el módulo de productos. */
export default function App() {
  return (
    <>
      <header className="encabezado">
        <h1>SGIV</h1>
        <span>Sistema de Gestión de Inventario y Ventas · Productos</span>
      </header>
      <main className="contenido">
        <ProductsPage />
      </main>
    </>
  );
}
