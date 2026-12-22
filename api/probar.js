
const pool = require('./db');

async function probarConexion() {
    try {
        const conexion = await pool.getConnection();

        console.log('¡Conexión exitosa con MySQL!');
        console.log('Base de datos: agencia_titicaca');

        conexion.release();
    } catch (error) {
        console.error('Error de conexión:', error.message);
    } finally {
        await pool.end();
    }
}

probarConexion();
