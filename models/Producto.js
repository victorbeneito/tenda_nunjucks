const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String, default: '' },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true },
  marca: { type: String, default: '' },
  categoria: { type: String, default: '' }, // Solo una categoría como String
  imagenes: { type: [String], default: [] }, // Array de urls
  variantes: { type: [String], default: [] }
});

module.exports = mongoose.model('Producto', productoSchema);
