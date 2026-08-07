import 'dotenv/config';
import express from 'express';

const port = process.env.PORT;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Funcionando"
    });
});

app.get("/teste", (req, res) => {
    res.json({
        message: "testando..."
    });
});

app.listen(port);

console.log(`Servidor rodando na porta http://localhost:${port}`);