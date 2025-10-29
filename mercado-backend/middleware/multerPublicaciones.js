// middlewares/multerPublicaciones.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Crear carpeta /uploads/publicaciones si no existe
const publicacionesDir = path.join(__dirname, '../uploads/publicaciones');
if (!fs.existsSync(publicacionesDir)) {
  fs.mkdirSync(publicacionesDir, { recursive: true });
}

const storagePublicaciones = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, publicacionesDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = 'pub-' + Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype.startsWith('image/') ||
    file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)
  ) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten imágenes'), false);
  }
};

const uploadPublicaciones = multer({
  storage: storagePublicaciones,
  fileFilter
});

module.exports = uploadPublicaciones;
