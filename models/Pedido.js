const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente' },
  fecha: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pedido', pedidoSchema);

