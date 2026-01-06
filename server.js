// server.js
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4000;

// Разрешаем кросс-доменные запросы
app.use(cors());

// Отдаем статические файлы из папки widget
app.use('/widget', express.static(path.join(__dirname, 'widget')));

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
