/** Indicador de carga mostrado mientras se procesa una operación. */
export default function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      Cargando...
    </div>
  );
}
