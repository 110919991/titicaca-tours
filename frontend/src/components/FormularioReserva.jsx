
import { useState } from 'react';

function FormularioReserva({ tours, onReservaRegistrada }) {
  const [cliente, setCliente] = useState('');
  const [tourId, setTourId] = useState('');
  const [personas, setPersonas] = useState(1);
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const registrarReserva = async (e) => {
    e.preventDefault();
    setMensaje('');

    if (!cliente.trim() || !tourId) {
      setMensaje('Completa todos los campos.');
      return;
    }

    if (!Number.isInteger(Number(personas)) ||
        Number(personas) < 1 ||
        Number(personas) > 20) {
      setMensaje('Ingresa entre 1 y 20 personas.');
      return;
    }

    try {
      setCargando(true);

      const respuesta = await fetch(
        'http://localhost:3000/api/reservas',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            cliente: cliente.trim(),
            tour_id: Number(tourId),
            personas: Number(personas)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'Error al registrar');
      }

      setMensaje('¡Reserva registrada correctamente!');
      setCliente('');
      setTourId('');
      setPersonas(1);

      onReservaRegistrada();

    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        🧾 Nueva reserva
      </h2>

      <form onSubmit={registrarReserva} className="space-y-4">

        <div>
          <label className="block text-sm font-medium mb-2">
            👤 Nombre del cliente
          </label>
          <input
            type="text"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            placeholder="Ej. Juan Pérez"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            🗺️ Selecciona un tour
          </label>
          <select
            value={tourId}
            onChange={(e) => setTourId(e.target.value)}
            className="w-full border rounded-lg p-3 bg-white"
          >
            <option value="">🏝️ Selecciona tu destino</option>
{tours.map((tour) => (
  <option key={tour.id} value={tour.id}>
    {tour.id === 1 ? '🛶' : tour.id === 2 ? '🌄' : '🏞️'} 
    {' '}{tour.nombre} - S/ {Number(tour.precio).toFixed(2)}
  </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            👥 Número de personas
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={personas}
            onChange={(e) => setPersonas(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {mensaje && (
          <p className="text-sm text-sky-700">
            {mensaje}
          </p>
        )}

        <button
          type="submit"
          disabled={cargando}
          className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-semibold p-3 rounded-lg transition"
        >
          {cargando ? 'Registrando...' : 'Registrar reserva'}
        </button>

      </form>
    </div>
  );
}

export default FormularioReserva;
