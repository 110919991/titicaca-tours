
import { useState, useEffect } from 'react';

import FormularioReserva from './components/FormularioReserva';
import ListaReservas from './components/ListaReservas';
import Resumen from './components/Resumen';

function App() {
  const [tours, setTours] = useState([]);
  const [reservas, setReservas] = useState([]);

  const cargarDatos = async () => {
    try {
      const [respuestaTours, respuestaReservas] =
        await Promise.all([
          fetch('http://localhost:3000/api/tours'),
          fetch('http://localhost:3000/api/reservas')
        ]);

      if (!respuestaTours.ok || !respuestaReservas.ok) {
        throw new Error('Error al cargar los datos');
      }

      const datosTours = await respuestaTours.json();
      const datosReservas = await respuestaReservas.json();

      setTours(datosTours);
      setReservas(datosReservas);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const eliminarReserva = async (id) => {
    try {
      const respuesta = await fetch(
        `http://localhost:3000/api/reservas/${id}`,
        { method: 'DELETE' }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'Error al eliminar');
      }

      cargarDatos();
    } catch (error) {
      alert(error.message);
    }
  };

  const destinos = [
    {
      nombre: 'Islas de los Uros',
      precio: 40,
      imagen: '/uros.jpg',
      descripcion: 'Conoce las tradicionales islas flotantes de totora.'
    },
    {
      nombre: 'Isla Taquile',
      precio: 90,
      imagen: '/taquile.jpg',
      descripcion: 'Descubre sus paisajes y su reconocida tradición textil.'
    },
    {
      nombre: 'Isla Amantaní',
      precio: 150,
      imagen: '/amantani.jpg',
      descripcion: 'Disfruta de la tranquilidad y cultura del lago Titicaca.'
    }
  ];

  return (
    <main className="min-h-screen bg-slate-100">

      <header className="bg-sky-950 text-white">
        <div className="max-w-6xl mx-auto px-5 py-5">
          <h1 className="text-2xl font-bold tracking-wide">
            TITICACA TOURS
          </h1>
          <p className="text-sky-200 text-sm mt-1">
            Puno - Perú | Descubre el lago Titicaca
          </p>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 pt-6">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src="/lago-titicaca.jpg"
            alt="Paisaje del lago Titicaca"
            className="w-full h-56 md:h-72 object-cover"
          />

          <div className="absolute inset-0 bg-black/35 flex flex-col justify-center px-7 md:px-12">
            <h2 className="text-white text-3xl md:text-4xl font-bold">
              Vive la experiencia del Titicaca
            </h2>
            <p className="text-white mt-3 max-w-lg">
              Explora nuestros destinos y disfruta de la riqueza
              natural y cultural de Puno.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-9">
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            Nuestros destinos
          </h2>
          <p className="text-slate-500 mt-1">
            Conoce algunos de los lugares más representativos del lago.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {destinos.map((destino) => (
            <article
              key={destino.nombre}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200"
            >
              <img
                src={destino.imagen}
                alt={destino.nombre}
                className="w-full h-44 object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg text-slate-800">
                  {destino.nombre}
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {destino.descripcion}
                </p>

                <p className="text-sky-800 font-bold mt-4">
                  Desde S/ {destino.precio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-5">
          Gestión de reservas
        </h2>

        <Resumen reservas={reservas} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <FormularioReserva
            tours={tours}
            onReservaRegistrada={cargarDatos}
          />

          <ListaReservas
            reservas={reservas}
            onEliminar={eliminarReserva}
          />
        </div>
      </section>

      <footer className="bg-sky-950 text-sky-100 text-center py-5">
        <p className="text-sm">
          Titicaca Tours | Puno - Perú
        </p>
      </footer>

    </main>
  );
}

export default App;
