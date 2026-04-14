import express from 'express';
import bookRoutes from './routes/bookRoutes.js';

const app = express();
const PORT = process.env.PORT || 9000;

app.use(express.json());
app.use('/', bookRoutes);

app.listen(PORT, () => {
  console.log(`✨ Server petualangan Tuan Baji berjalan di http://localhost:${PORT}`);
});