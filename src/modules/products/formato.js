/** Formatea un valor como pesos colombianos, por ejemplo $ 12.900. */
export const formatearPrecio = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor);
