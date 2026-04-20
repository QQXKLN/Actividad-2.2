const mysql = require('mysql2');


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',     
  password: 'Dieguin100416@',      
  database: 'actividad6'
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('✅ Conectado a la base de datos MySQL');
});


const guardarSolicitud = (nombre, email, mensaje, callback) => {
  const query = 'INSERT INTO solicitudes (nombre, email, mensaje) VALUES (?, ?, ?)';
  connection.query(query, [nombre, email, mensaje], (err, results) => {
    if (err) {
      return callback(err);
    }
    callback(null, results);
  });
};

module.exports = {
  guardarSolicitud
};