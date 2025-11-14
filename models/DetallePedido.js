const mongoose = require('mongoose');

const detallePedidoSchema = new mongoose.Schema({
  pedido: { type: mongoose.Schema.Types.ObjectId, ref: 'Pedido' },
  producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto' },
  cantidad: Number,
  precioUnitario: Number,
});

module.exports = mongoose.model('DetallePedido', detallePedidoSchema);
