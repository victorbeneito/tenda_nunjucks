const mongoose = require('mongoose');

const marcaSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  sitioWeb: String,
  logo: String, // URL o ruta de imagen
});

module.exports = mongoose.model('Marca', marcaSchema);
