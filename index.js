require('dotenv').config();

const express = require('express'); //commonjs module
//import express from 'express'; es6 module
const cors = require('cors');

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('My Project personal');
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;

    console.log(name, email);

    res.send(`Hello, ${name}`);
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User  ${userId} profile`);
});
app.listen(PORT, () => {
    console.log('API is running on http://localhost:${PORT}'); 
});