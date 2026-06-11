const express = require('express');
const path = require('path');
const mysql = require('mysql2');

const app = express();

/* ========================================
   CONEXIÓN MYSQL
   ======================================== */

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'MARCOSD2006',
    database: 'musicapp',
    port: 3306
});

db.connect((err) => {

    if (err) {
        console.error(err);
        return;
    }

    console.log('✅ MySQL conectado');
});

/* ========================================
   MIDDLEWARES
======================================== */

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({
    extended: true
}));

app.use(express.json());

/* ========================================
   RUTAS GET
======================================== */

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'loguin.html'));
});

app.get('/inicio', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'mi pagina.html'));
});

app.get('/explorar', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'explorar.html'));
});

app.get('/crear-lista', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'crear_lista.html'));
});

/* ========================================
   LOGIN
======================================== */

app.post('/api/login', (req, res) => {

    const { user, pass } = req.body;

    const sql =
    'SELECT * FROM usuarios WHERE usuario=? AND password=?';

    db.query(sql, [user, pass], (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).send('Error servidor');
        }

        if (results.length > 0) {

            res.json({
                success: true
            });

        } else {

            res.json({
                success: false
            });
        }

    });

});

/* ========================================
   SERVIDOR
======================================== */

app.listen(3000, () => {
    console.log('🔥 Servidor en http://localhost:3000');
});