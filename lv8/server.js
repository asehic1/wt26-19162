
const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// Omogucavanje pristupa HTML, CSS i JS datotekama
app.use(express.static(path.join(__dirname, 'public')));

// Resurs 1
app.get('/resurs1', (req, res) => {
    res.json({
        naziv: 'Sala 1',
        vrijednost: 15
    });
});

// Resurs 2
app.get('/resurs2', (req, res) => {
    res.json({
        naziv: 'Sala 2',
        vrijednost: 8
    });
});

// Pokretanje servera
app.listen(PORT, () => {
    console.log(`Server pokrenut na http://localhost:${PORT}`);
});
