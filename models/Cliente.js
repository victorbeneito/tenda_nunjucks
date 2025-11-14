const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  telefono: String,
  direccion: String,
});

module.exports = mongoose.model('Cliente', clienteSchema);
