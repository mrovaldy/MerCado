const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 📁 Crear carpeta /uploads/inventario si no existe
const dir = path.join(__dirname, '../uploads/inventario');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// ⚙️ Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, dir); // Guardar en /uploads/inventario
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = 'img-' + Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  }
});

// 🔒 Filtro de archivos (solo imágenes)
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

const upload = multer({
  storage,
  fileFilter
});

module.exports = upload;
