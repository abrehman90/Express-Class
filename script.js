const express = require("express");
const ejs = require('ejs');
const app = express()

app.set("view engine", "ejs");

app.use(function(req, res, next){
    console.log("ya ha humara midle man");
    next();
})

app.get('/', (req, res) => {
    res.send('hello hy by')
})

app.get('/user', (req, res) => {
    res.send('Abdul Rehman')
})

app.get('/user/:username', (req, res) => {
    res.send(`Hi ${req.params.username}`)
})

app.get('/user/:username/detail', (req, res) => {
    res.send(`Hi ${req.params.username} By`)
})

app.listen(3000)