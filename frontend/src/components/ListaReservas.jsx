
function ListaReservas({ reservas, onEliminar }) {
  const eliminarReserva = (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar esta reserva?'
    );

    if (confirmar) {
      onEliminar(id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        📋 Reservas de nuestros viajeros
      </h2>

      {reservas.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          🌊 ¡Aún no tenemos viajeros registrados!
        </p>
      ) : (
        <div className="space-y-4">
          {reservas.map((reserva) => (
            <div
              key={reserva.id}
              className="border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <h3 className="font-bold text-slate-800">
                  {reserva.cliente}
                </h3>

                <p className="text-sm text-gray-600">
                  {reserva.tour}
                </p>

                <p className="text-sm text-gray-500">
                  Personas: {reserva.personas}
                </p>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                <span className="font-bold text-sky-700">
                  S/ {Number(reserva.total).toFixed(2)}
                </span>

                <button
                  onClick={() => eliminarReserva(reserva.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm transition"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaReservas;
