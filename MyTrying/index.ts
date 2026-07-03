import express from 'express';
const app = express();
import { calculator } from './calculator.ts';

app.use(express.json());

app.get('/ping', (_req, res) => {
    res.send('pong pong pong');
});


app.post('/calculate', (req, res) => {
  const { value1, value2, op } = req.body;

  const result = calculator(value1, value2, op);
  return res.send({ result });
});

const PORT = 3003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

