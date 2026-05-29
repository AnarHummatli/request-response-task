const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

const mahsullariOxu = () => {
    const data = fs.readFileSync('mahsullar.json', 'utf8');
    return JSON.parse(data);
};

app.get('/mahsullar', (req, res) => {
    const mahsullar = mahsullariOxu();
    const limit = parseInt(req.query.limit || req.query.say);
    const offset = parseInt(req.query.offset || req.query.ofset);

    if (!isNaN(limit) || !isNaN(offset)) {
        const baslangic = !isNaN(offset) ? offset : 0;
        const son = !isNaN(limit) ? baslangic + limit : mahsullar.length;
        
        const netice = mahsullar.slice(baslangic, son);
        return res.json(netice);
    }

    res.json(mahsullar);
});

app.get('/mahsullar/:id', (req, res) => {
    const mahsullar = mahsullariOxu();
    const mahsulId = parseInt(req.params.id);
    
    const tapilanMahsul = mahsullar.find(m => m.id === mahsulId);

    if (!tapilanMahsul) {
        return res.status(404).json({ mesaj: "Məhsul tapılmadı!" });
    }

    res.json(tapilanMahsul);
});

app.listen(PORT, () => {
    console.log(`Serverimiz http://localhost:${PORT} portunda aktivdir.`);
});