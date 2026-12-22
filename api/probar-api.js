
async function probarAPI() {
    try {
        // 1. Registrar una reserva
        console.log('\n--- REGISTRANDO RESERVA ---');

        const respuestaPost = await fetch(
            'http://localhost:3000/api/reservas',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    cliente: 'Juan Perez',
                    tour_id: 1,
                    personas: 5
                })
            }
        );

        const resultadoPost = await respuestaPost.json();
        console.log('Estado:', respuestaPost.status);
        console.log(resultadoPost);

        if (!respuestaPost.ok) return;

        const idReserva = resultadoPost.reserva.id;

        // 2. Consultar las reservas
        console.log('\n--- CONSULTANDO RESERVAS ---');

        const respuestaGet = await fetch(
            'http://localhost:3000/api/reservas'
        );

        const resultadoGet = await respuestaGet.json();
        console.log(resultadoGet);

        // 3. Eliminar la reserva creada
        console.log('\n--- ELIMINANDO RESERVA ---');

        const respuestaDelete = await fetch(
            `http://localhost:3000/api/reservas/${idReserva}`,
            { method: 'DELETE' }
        );

        console.log('Estado:', respuestaDelete.status);
        console.log(await respuestaDelete.json());

    } catch (error) {
        console.error('Error:', error.message);
    }
}

probarAPI();
