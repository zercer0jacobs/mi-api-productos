import express from 'express';
import productosRouter from './routes/productos.routes.js';

const app = express();
app.use(express.json());
app.use(productosRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API lista en puerto ${port}`));
