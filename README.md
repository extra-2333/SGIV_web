# SGIV · Módulo de productos (React)

Evidencia **GA7-220501096-AA4-EV03** · Aprendiz: Jaime Francisco Hernández Páez · Ficha 3336095 · SENA CGI Montería

Front-end del módulo de productos del Sistema de Gestión de Inventario y Ventas (SGIV), construido con
React 18 (componentes funcionales y Hooks) y Vite.

## Artefactos que implementa

| Artefacto | Implementación |
|---|---|
| RF01 Registro de productos / HU01 / CU01 | `ProductForm`: nombre, referencia, categoría, precio y cantidad; sin duplicados y con mensaje de confirmación |
| RF03 Consulta / HU03 / CU03 | `ProductList` con búsqueda por nombre, referencia o categoría y `ProductDetails` |
| Componentes del taller AA4-EV02 | `components/common` (Button, Input, Select, Table, Modal, SearchBar, Notification, Loader), `modules/products`, `services` |

## Estructura

```
src/
├── components/common/   Componentes reutilizables
├── modules/products/    ProductsPage, ProductList, ProductForm, ProductDetails
├── services/            productService.js (datos y validaciones) y sus pruebas
├── App.jsx · main.jsx · styles.css
```

`productService.js` guarda los datos en `localStorage` y expone funciones asíncronas; al conectar la API
(MySQL 8.0) solo se reemplaza el cuerpo de esas funciones por llamadas `fetch`.

## Ejecución

```bash
npm install
npm run dev      # servidor de desarrollo
npm test         # pruebas unitarias (Vitest)
npm run lint     # estándares de codificación (ESLint)
npm run build    # versión de producción
```

## Estándares de codificación

- ESLint (reglas recomendadas de JavaScript, React y Hooks) y Prettier (`npm run format`).
- Componentes en `PascalCase.jsx`, funciones y variables en `camelCase`, constantes en `MAYUSCULAS_CON_GUION_BAJO`.
- Un componente por archivo y comentarios JSDoc en cada componente y función.

## Versionamiento

Git con rama `main` y rama de funcionalidad `feature/modulo-productos`, integrada con `merge --no-ff`.
Mensajes de commit con prefijos `feat:`, `chore:` y `docs:`.
