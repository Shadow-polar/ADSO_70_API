const mongoose = require('mongoose');

const postSchema = mongoose.Schema({ 

    nombre: {
        type: String,
        required: true
    },

    correo: {
        type: String,
        required: true
    },

    contraseña: {
        type: String,
        required: true
    },

    direccion: {
        type: String,
        required: true
    },

    celular: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model('Post', postSchema, 'usuarios');