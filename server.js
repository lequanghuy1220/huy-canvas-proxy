const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Cho phép nhận dữ liệu từ Salesforce Canvas
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
    <h2>Welcome to Huy's Canvas Proxy App!</h2>
    <p>This page is hosted on Heroku and can be embedded inside Salesforce.</p>
  `);
});

// Endpoint callback (nếu Salesforce gọi đến)
app.post('/callback', (req, res) => {
    console.log('Canvas POST:', req.body);
    res.send('Callback received');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
