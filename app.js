const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('<h1>Welcome to ShopEasy Lite!</h1><p>Version 1</p>');
});

app.get('/products', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop', price: 50000 },
        { id: 2, name: 'Headphones', price: 2000 },
        { id: 3, name: 'Keyboard', price: 1500 }
    ]);
});

app.listen(PORT, () => {
    console.log(`ShopEasy Lite running on port ${PORT}`);
});

module.exports = app;
