const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const port = 3000;

//Parsear las solicitudes a formato JSON
app.use(bodyParser.json());

//Importar y usar las rutas de posts
const postRoutes = require('./routes/post');
app.use('/servicios', postRoutes);  

//Ruta de prueba por defecto
app.get('/', (req, res) => {
  res.send('Prueba 1 de respuesta del Server!');
});

//Conexion limpia y moderna sin opciones de configuración adicionales
mongoose.connect('mongodb://localhost:27017/merakiDB')
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.error('Error connecting to MongoDB:', error);
    });

//Configuracion del puerto de escucha del servidor
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
