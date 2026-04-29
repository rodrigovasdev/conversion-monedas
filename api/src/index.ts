import express from 'express';
import cors from 'cors';
import type { ConvertRequestBody, MindicadorResponse, UFValue } from './types';

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const PORT = 3000;

app.post('/convert', async (req, res) => {
  try {
    const { amount, to } = (req.body ?? {}) as ConvertRequestBody;

    if (!amount || !to) {
      return res.status(400).json({ error: 'Faltan datos' });
    }

    const response = await fetch('https://mindicador.cl/api/uf');
    const data = await response.json() as MindicadorResponse;

    const ufValue: UFValue = data.serie[0].valor;

    let result;

    if (to === 'UF') {
      result = amount / ufValue;
    } else if (to === 'CLP') {
      result = amount * ufValue;
    } else {
      return res.status(400).json({ error: 'Conversión inválida' });
    }

    res.json({result});

  } catch (error) {
    console.error('Error en /convert:', error);
    const message = error instanceof Error ? error.message : String(error);
    res.status(500).json({ error: 'Error al obtener UF', detail: message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});