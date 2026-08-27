const express = require('express');

const router = express.Router();

const Post = require('../models/Post');

// 1. Obtener todos los usuarios (GET)
router.get('/', async (req, res) => {

    try {
        const usuarios = await Post.find();

        res.json(usuarios);

    } catch (error) {

        res.json({ message: error.message });

    }

});


// 2. Crear un nuevo usuario (POST)
router.post('/', async (req, res) => {

    const usuario = new Post({

        nombre: req.body.nombre,
        correo: req.body.correo,
        contraseña: req.body.contraseña,
        direccion: req.body.direccion,
        celular: req.body.celular

    });

    try {

        const usuarioGuardado = await usuario.save();

        res.json(usuarioGuardado);

    } catch (error) {

        res.json({ message: error.message });

    }

});


// 3. Obtener un usuario específico por ID (GET)
router.get('/:postId', async (req, res) => {

    try {

        const usuario = await Post.findById(req.params.postId);

        res.json(usuario);

    } catch (error) {

        res.json({ message: error.message });

    }

});


// 4. Eliminar un usuario por ID (DELETE)
router.delete('/:postId', async (req, res) => {

    try {

        const usuarioEliminado = await Post.deleteOne({
            _id: req.params.postId
        });

        res.json(usuarioEliminado);

    } catch (error) {

        res.json({ message: error.message });

    }

});


// 5. Actualizar un usuario por ID (PATCH)
router.patch('/:postId', async (req, res) => {

    try {

        const usuarioActualizado = await Post.updateOne(

            {
                _id: req.params.postId
            },

            {
                $set: req.body
            }

        );

        res.json(usuarioActualizado);

    } catch (error) {

        res.json({ message: error.message });

    }

});

module.exports = router;