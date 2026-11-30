// Lee el archivo .env (MONGO_URI y PORT)
require('dotenv').config();

// Librerías
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

// Crea el servidor
const app = express();
app.use(cors());
app.use(express.json());

// Conecta con MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.log('Error de conexión:', error));

// Define cómo es un usuario: nombre, email y contraseña cifrada
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

// Crea el modelo. Los usuarios se guardarán en la colección "usuarios"
const Usuario = mongoose.model('Usuario', usuarioSchema);

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

// Registro: pide nombre, email y contraseña
app.post('/registro', async (req, res) => {
    const { nombre, email, password } = req.body;

    // Si falta algún dato, error 400
    if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Faltan datos' });
    }

    // Si el email ya existe, error 409
    const existe = await Usuario.findOne({ email });
    if (existe) {
        return res.status(409).json({ error: 'Ese email ya está registrado' });
    }

    // Cifra la contraseña y guarda el usuario
    const cifrada = await bcrypt.hash(password, 10);
    await Usuario.create({ nombre, email, password: cifrada });

    res.json({ mensaje: 'Usuario registrado' });
});

// Login: pide solo email y contraseña
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Si falta algún dato, error 400
    if (!email || !password) {
        return res.status(400).json({ error: 'Faltan datos' });
    }

    // Busca el usuario por email
    const usuario = await Usuario.findOne({ email });

    // Si no existe, error 401
    if (!usuario) {
        return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Compara la contraseña escrita con la cifrada guardada
    const correcta = await bcrypt.compare(password, usuario.password);
    if (!correcta) {
        return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Todo correcto: devuelve el nombre y el email para mostrarlos en la página
    res.json({ mensaje: 'Sesión iniciada', nombre: usuario.nombre, email: usuario.email });
});

// Arranca el servidor
app.listen(process.env.PORT, () => {
    console.log('Servidor en puerto ' + process.env.PORT);
});