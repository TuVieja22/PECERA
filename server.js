const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const puerto = 3000; // Aquí definimos la variable que te daba error

// Middlewares para leer datos de formularios y JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// 1. CONFIGURACIÓN DE CONEXIÓN A MYSQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // <--- SI USAS XAMPP DÉJALO VACÍO. SI NO, PON TU CLAVE.
    database: 'aquacare'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Error de conexión a MySQL:', err.sqlMessage);
        return;
    }
    console.log('🐬 Conectado a la base de datos MySQL (AquaCare)');
});

// 2. RUTAS DE USUARIO (REGISTRO Y LOGIN)

// Ruta de Registro
app.post('/api/registro', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        // Encriptamos la contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const sql = 'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)';
        db.query(sql, [nombre, email, hashedPassword], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error: El correo ya existe.");
            }
            res.redirect('/login.html?success=true');
        });
    } catch (error) {
        res.status(500).send("Error en el servidor durante el registro.");
    }
});

// Ruta de Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM usuarios WHERE email = ?';

    db.query(sql, [email], async (err, results) => {
        if (err) throw err;

        if (results.length > 0) {
            // Comparamos la clave escrita con la encriptada en la DB
            const match = await bcrypt.compare(password, results[0].password);
            if (match) {
                return res.redirect('/dashboard.html');
            }
        }
        res.send("Correo o contraseña incorrectos. <a href='/login.html'>Volver a intentar</a>");
    });
});

// 3. RUTAS PARA LOS SENSORES Y CONTROL (DASHBOARD)

// Obtener datos de los sensores (Simulados por ahora)
app.get('/api/estado', (req, res) => {
    res.json({
        temperatura: 25.8,
        ph: 8.2,
        nivel: "Normal",
        luces: "Manual"
    });
});

// Controlar dispositivos desde los botones
app.post('/api/control', (req, res) => {
    const { dispositivo, accion } = req.body;
    console.log(`🕹️ Comando recibido: ${accion} para ${dispositivo}`);
    res.json({ status: "success", message: `Acción ${accion} ejecutada` });
});

// 4. INICIO DEL SERVIDOR (SOLO UNO AL FINAL)
app.listen(puerto, () => {
    console.log(`🌊 Servidor AquaCare corriendo en http://localhost:${puerto}`);
});