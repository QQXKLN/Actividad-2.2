const express = require('express');
const path = require('path');
const db = require('./src/db/conexion');

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));


app.post('/enviar-solicitud', (req, res) => {
  const { nombre, email, mensaje } = req.body;

  
  if (!nombre || !email || !mensaje) {
    return res.status(400).send('Todos los campos son obligatorios');
  }

 
  db.guardarSolicitud(nombre, email, mensaje, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error al guardar en la base de datos');
    }
   
    res.send('<h1>¡Solicitud recibida con éxito!</h1><a href="/">Volver</a>');
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});