const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
const methodOverride = require('method-override');
const nunjucks = require('nunjucks');
const productosRouter = require('./routes/productos');
const Producto = require('./models/Producto');
const app = express();
require('dotenv').config();


app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method')); 
app.use(express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));

nunjucks.configure('views', {
  autoescape: true,
  express: app,
  watch: true,
});
app.set('view engine', 'njk');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error MongoDB:', err));

// Rutas para páginas (render de plantillas)
app.get('/', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.render('index', { productos });
  } catch (error) {
    res.status(500).send('Error al cargar productos');
  }
});

app.get('/productos/:id/editar', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.status(404).send('Producto no encontrado');
    res.render('editar', { producto });
  } catch (error) {
    res.status(500).send('Error al cargar producto para editar');
  }
});

// Crear producto desde formulario HTML (redirección a la web)
app.post('/productos', async (req, res) => {
  try {
    const imagenes = req.body.imagenes
      ? req.body.imagenes.split(',').map(s => s.trim())
      : [];
    const { nombre, marca, categoria, descripcion } = req.body;
    const precio = parseFloat(req.body.precio);
    const stock = parseInt(req.body.stock, 10);

    const productoData = {
      nombre,
      marca,
      categoria,
      descripcion,
      precio,
      stock,
      imagenes,
    };

    const producto = new Producto(productoData);
    await producto.save();
    res.redirect('/');
  } catch (error) {
    res.status(400).send('Error al crear producto');
  }
});

// Actualizar producto desde formulario HTML (redirección a la web)
app.put('/productos/:id', async (req, res) => {
  try {
    const imagenes = req.body.imagenes
      ? req.body.imagenes.split(',').map(s => s.trim())
      : [];
    const { nombre, marca, categoria, descripcion } = req.body;
    const precio = parseFloat(req.body.precio);
    const stock = parseInt(req.body.stock, 10);

    const updateData = {
      nombre,
      marca,
      categoria,
      descripcion,
      precio,
      stock,
      imagenes,
    };

    const producto = await Producto.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!producto) return res.status(404).send('Producto no encontrado');
    res.redirect('/');
  } catch (error) {
    res.status(400).send('Error al actualizar producto');
  }
});

// Eliminar producto desde formulario HTML (redirección a la web)
app.delete('/productos/:id', async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);
    if (!producto) return res.status(404).send('Producto no encontrado');
    res.redirect('/');
  } catch (error) {
    res.status(500).send('Error al eliminar producto');
  }
});

// Montar router API para productos bajo prefijo /api/productos
app.use('/api/productos', productosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en puerto ${PORT}`);
});
