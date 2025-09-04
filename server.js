// Importar el módulo Express
const express = require('express');
// Crear una instancia de la aplicación Express
const app = express();
// Definir el puerto en el que el servidor escuchará las peticiones
const PORT = 3000;

// Middleware para parsear JSON en el cuerpo de las peticiones
// Esto es necesario para manejar datos enviados en formato JSON (ej. en peticiones POST)
app.use(express.json());

// Middleware para permitir CORS (Cross-Origin Resource Sharing)
// Esto es crucial para que el frontend (que puede estar en un puerto diferente)
// pueda hacer peticiones al backend sin ser bloqueado por las políticas de seguridad del navegador.
app.use((req, res, next) => {
    // Permitir el acceso desde cualquier origen ('*')
    res.header('Access-Control-Allow-Origin', '*');
    // Permitir los métodos HTTP que se usarán (GET, POST, PUT, DELETE, OPTIONS)
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    // Permitir los encabezados que se enviarán en la petición
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    // Si la petición es OPTIONS (preflight request), responder con 200 OK
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    // Continuar con la siguiente función middleware o ruta
    next();
});

// Ruta raíz: Responde a las peticiones GET en '/'
app.get('/', (req, res) => {
    // Envía una respuesta de texto simple
    res.send('¡Hola desde el servidor backend!');
});

// Ruta para obtener datos de usuarios (simulados)
app.get('/api/usuarios', (req, res) => {
    const usuarios = [
        { id: 1, nombre: 'Ana', email: 'ana@example.com' },
        { id: 2, nombre: 'Juan', email: 'juan@example.com' }
    ];
    // Envía los datos de usuarios como JSON
    res.json(usuarios);
});

// Ruta para manejar el envío de nuevos usuarios (simulado)
app.post('/api/usuarios', (req, res) => {
    // Accede a los datos enviados en el cuerpo de la petición
    const nuevoUsuario = req.body;
    console.log('Nuevo usuario recibido:', nuevoUsuario);
    // Simula el guardado y envía una respuesta con el nuevo usuario y un mensaje
    res.status(201).json({ message: 'Usuario creado con éxito', user: nuevoUsuario });
});

// Iniciar el servidor y escuchar en el puerto definido
app.listen(PORT, () => {
    console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
});