
function Resumen({ reservas }) {
  const numeroReservas = reservas.length;

  const totalPersonas = reservas.reduce(
    (suma, reserva) => suma + Number(reserva.personas),
    0
  );

  const recaudacion = reservas.reduce(
    (suma, reserva) => suma + Number(reserva.total),
    0
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

      <div className="bg-white p-5 rounded-xl shadow-md">
        <p className="text-gray-500 text-sm">
          	📋 Reservas
        </p>
        <h3 className="text-3xl font-bold text-sky-700">
          {numeroReservas}
        </h3>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-md">
        <p className="text-gray-500 text-sm">
          👥 Viajeros
        </p>
        <h3 className="text-3xl font-bold text-sky-700">
          {totalPersonas}
        </h3>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-md">
        <p className="text-gray-500 text-sm">
          💰 Recaudación
        </p>
        <h3 className="text-3xl font-bold text-green-600">
          S/ {recaudacion.toFixed(2)}
        </h3>
      </div>

    </div>
  );
}

export default Resumen;
