require('dotenv').config();
const express = require('express');
const router = express.Router();
const http = require('http'); // usamos servidor http
const cors = require('cors');
const app = express();
const path = require('path');
const authRouter = require('./routes/auth');
const busquedaAvanzada = require('./routes/busqueda');
const perfilRoutes = require('./routes/perfil')
const inventarioRoutes = require('./routes/inventario');
const interaccionesGlobalRoutes = require('./routes/interaccionesGlobal');
const interaccionesRoutes = require('./routes/interacciones');
const interaccionesInventarioRoutes = require('./routes/interaccionesInventario');
const comentariosRoutes = require('./routes/comentarios');
const movimientosRoutes = require('./routes/movimientos')
const divisasRoutes = require('./routes/divisas');
const configuracionNegocioRoutes = require('./routes/ConfiguracionNegocio');
const solicitudesRoutes = require('./routes/solicitudes-empleo');
const ofertasEmpleoRoutes = require('./routes/ofertas-empleo');
const empleadosRoutes = require('./routes/empleados');
const clientesRoutes = require('./routes/clientes');
const notificacionesRoutes = require('./routes/notificaciones');
const productos_pendientes = require('./routes/productosPendientes');
const publicacionesRoutes = require('./routes/publicaciones');
const domicilioRoutes = require('./routes/domicilios');
const transportesRoutes = require('./routes/transportes');
const { Server } = require('socket.io');
const server = http.createServer(app);
const mensajesRoutes = require('./routes/mensajes');
const afiliacionesRoutes = require('./routes/afiliaciones');
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', // tu frontend local
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  },
});

app.use(cors());
app.use(express.json()); // Para leer JSON
io.on('connection', socket => {
  console.log('Cliente conectado al WebSocket');

  socket.on('disconnect', () => {
    console.log('❌ Cliente desconectado del WebSocket'); // Puedes usar un mensaje más descriptivo si quieres
  });

  socket.on('unirse', (usuarioId) => {
    socket.join(usuarioId.toString());
    console.log(`🟣 Usuario ${usuarioId} unido a su sala`);
  });
// Notificar actualización del contador
socket.on('actualizar_contador_mensajes', ({ receptorId }) => {
  io.to(receptorId.toString()).emit('contador_mensajes_actualizado');
});

socket.on('disconnect', () => {
  console.log('❌ Usuario desconectado');
});
socket.on('nueva_notificacion', ({ receptorId }) => {
  io.to(receptorId.toString()).emit('contador_notificaciones_actualizado');
});


});


app.set('io', io); // Hacemos que io esté disponible en las rutas
app.use('/uploads', express.static('uploads'));
app.use('/uploads/publicaciones', express.static(path.join(__dirname, 'uploads/publicaciones')));
app.use('/uploads/inventario', express.static(path.join(__dirname, 'uploads/inventario')));
app.use('/api', busquedaAvanzada); // Para la búsqueda avanzada
app.use('/api/perfil', perfilRoutes); // Para el perfil público
app.use('/api/inventario', inventarioRoutes);
app.use('/api/interacciones-global', interaccionesGlobalRoutes); // Para interacciones globales
app.use('/api/interacciones', interaccionesRoutes);
app.use('/api/interacciones-inventario', interaccionesInventarioRoutes);
app.use('/api/comentarios', comentariosRoutes);
app.use('/api/movimientos', movimientosRoutes);
app.use('/api/divisas', divisasRoutes);
app.use('/api/negocio', configuracionNegocioRoutes);
app.use('/api/solicitudes-empleo', solicitudesRoutes);
app.use('/api/ofertas-empleo', ofertasEmpleoRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/notificaciones', notificacionesRoutes);
app.use('/api/productos-pendientes', productos_pendientes);
app.use('/api/mensajes', mensajesRoutes);
app.use('/api/publicaciones', publicacionesRoutes);   
app.use('/api/domicilios', domicilioRoutes);    
app.use('/api/transportes', transportesRoutes); 
app.use('/api/afiliaciones', afiliacionesRoutes);

// Conectar el router
app.use('/api', authRouter);
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Servidor (con Websocket) corriendo en http://localhost:${PORT}`);
});


