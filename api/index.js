
const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Registro de peticiones
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 1. GET: listar tours
app.get('/api/tours', async (req, res) => {
    try {
        const [tours] = await pool.execute(
            'SELECT * FROM tours'
        );

        res.json(tours);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los tours'
        });
    }
});

// 2. GET: listar reservas con nombre del tour
app.get('/api/reservas', async (req, res) => {
    try {
        const [reservas] = await pool.execute(`
            SELECT
                reservas.id,
                reservas.cliente,
                reservas.tour_id,
                tours.nombre AS tour,
                tours.precio,
                reservas.personas,
                reservas.total
            FROM reservas
            INNER JOIN tours
                ON reservas.tour_id = tours.id
            ORDER BY reservas.id DESC
        `);

        res.json(reservas);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las reservas'
        });
    }
});

// 3. POST: registrar una reserva
app.post('/api/reservas', async (req, res) => {
    try {
        const { cliente, tour_id, personas } = req.body;

        // Validar cliente
        if (
            typeof cliente !== 'string' ||
            cliente.trim() === ''
        ) {
            return res.status(400).json({
                mensaje: 'El nombre del cliente es obligatorio'
            });
        }

        // Validar cantidad de personas
        if (
            !Number.isInteger(personas) ||
            personas < 1 ||
            personas > 20
        ) {
            return res.status(400).json({
                mensaje: 'Las personas deben ser un entero entre 1 y 20'
            });
        }

        // Validar ID del tour
        if (!Number.isInteger(tour_id) || tour_id < 1) {
            return res.status(400).json({
                mensaje: 'El tour seleccionado no es válido'
            });
        }

        // Buscar el precio del tour en MySQL
        const [tours] = await pool.execute(
            'SELECT * FROM tours WHERE id = ?',
            [tour_id]
        );

        if (tours.length === 0) {
            return res.status(400).json({
                mensaje: 'El tour no existe'
            });
        }

        // Calcular subtotal y descuento
        const precio = Number(tours[0].precio);
        const subtotal = precio * personas;
        const descuento = personas >= 5
            ? subtotal * 0.10
            : 0;

        const total = Number(
            (subtotal - descuento).toFixed(2)
        );

        // Insertar reserva
        const [resultado] = await pool.execute(
            `INSERT INTO reservas
            (cliente, tour_id, personas, total)
            VALUES (?, ?, ?, ?)`,
            [cliente.trim(), tour_id, personas, total]
        );

        res.status(201).json({
            mensaje: 'Reserva registrada correctamente',
            reserva: {
                id: resultado.insertId,
                cliente: cliente.trim(),
                tour: tours[0].nombre,
                personas,
                subtotal: Number(subtotal.toFixed(2)),
                descuento: Number(descuento.toFixed(2)),
                total
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al registrar la reserva'
        });
    }
});

// 4. DELETE: eliminar una reserva
app.delete('/api/reservas/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                mensaje: 'ID de reserva no válido'
            });
        }

        const [resultado] = await pool.execute(
            'DELETE FROM reservas WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.json({
            mensaje: 'Reserva eliminada correctamente'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al eliminar la reserva'
        });
    }
});

// Ruta para direcciones inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
