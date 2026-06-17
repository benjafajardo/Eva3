import { useState } from "react";

const App = () => {
  const [destino, setDestino] = useState("");
  const [personas, setPersonas] = useState("");
  const [dias, setDias] = useState("");
  const [presupuestoDiario, setPresupuestoDiario] = useState("");
  const [resultado, setResultado] = useState(null);
  const [estado, setEstado] = useState("");

  const calcular = (e) => {
    e.preventDefault();

    if (!destino || !personas || !dias || !presupuestoDiario) {
      alert("por favor, complete todas las casillas para que pueda funcionar");
      return;
    }

    const p = parseInt(personas) || 0;
    const d = parseInt(dias) || 0;
    const pre = parseFloat(presupuestoDiario) || 0;

//formula del ccalculo (Personas × Días × Presupuesto Diario)
    const costoTotal = p * d * pre;

    let clasificacion;
    if (costoTotal > 1500000) clasificacion = "Presupuesto Elevado - Gasto excesivo";
    else if (costoTotal >= 800000) clasificacion = "Presupuesto Moderado - Gasto intermedio";
    else clasificacion = "Viaje accesible - Apto y controlado";

    setResultado(costoTotal);
    setEstado(clasificacion);
  };

  const limpiar = () => {
    setDestino("");
    setPersonas("");
    setDias("");
    setPresupuestoDiario("");
    setResultado(null);
    setEstado("");
  };

  const obtenerColor = () => {
    if (estado.includes("Elevado")) return "danger";//color rojo
    if (estado.includes("Moderado")) return "warning";//coloramarillo
    return "secondary";//color gris
  };

return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-dark text-white">
              <h3 className="mb-0">Simulador de presupuesto de viajes</h3>
            </div>             
            
            <div className="card-body">
              <form onSubmit={calcular}>
                <div className="mb-3">
                  <label className="form-label">Destino:</label>
                  <input type="text" className="form-control" value={destino} onChange={(e) => setDestino(e.target.value)} placeholder="ej: Tokio..." />
                </div>
                <div className="mb-3">
                  <label className="form-label">Numero de personas:</label>
                  <input type="number" className="form-control" value={personas} onChange={(e) => setPersonas(e.target.value)} placeholder="ej: 4" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Días de estadia:</label>
                  <input type="number" className="form-control" value={dias} onChange={(e) => setDias(e.target.value)} placeholder="ej: 12" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Presupuesto diario por persona:</label>
                  <input type="number" className="form-control" value={presupuestoDiario} onChange={(e) => setPresupuestoDiario(e.target.value)} placeholder="ej: 60000" />
                </div>

                <div className="d-flex gap-2">
                  <button className="btn btn-dark" type="submit">Calcular</button>
                  <button className="btn btn-secondary" type="button" onClick={limpiar}>Limpiar</button>
                </div>
              </form>

              {resultado !== null && (
                <div className={`alert alert-${obtenerColor()} my-4`}>
                  <h5>resultado del presupuesto</h5>
                  <p><strong>destino: </strong> {destino}</p>
                  <p><strong>costo total del presupuesto: </strong> ${resultado.toLocaleString('es-CL')}</p>
                  <p><strong>categoría: </strong> {estado}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;