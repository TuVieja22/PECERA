const express = require('express');
const app = express();
const puerto = 3000;

// Esto le dice a Node que sirva tus archivos de la web (HTML, CSS, JS)
app.use(express.static(__dirname));

// Una "Ruta" de prueba para asegurarnos que funciona
app.get('/api/estado', (req, res) => {
    res.json({ mensaje: "¡El servidor de AquaCare está funcionando perfecto!" });
});

// Encender el servidor
app.listen(puerto, () => {
    console.log(`🌊 Servidor AquaCare corriendo en http://localhost:3000`);
});