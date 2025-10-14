//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import express from 'express';
import bodyParser from 'body-parser';
import { dirname } from "path";
import { fileURLToPath } from "url";
import 'dotenv/config';

const app = express();
const port = 3000;
const __dirname = dirname(fileURLToPath(import.meta.url));

// Middleware para leer datos de formularios
app.use(bodyParser.urlencoded({ extended: true }));


// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});


// Ruta POST (verifica el password)
app.post('/check', (req, res) => {
    const password = req.body.password;

    if (password === process.env.SECRET_PASSWORD) {
        res.sendFile(__dirname + '/public/secret.html');
    } else {
        res.status(401).send("<h1>Access denied 😅</h1>");
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
