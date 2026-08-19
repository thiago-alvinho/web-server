const express = require ('express')

const app = express()

app.get('', (req, res) => {
    res.send('Hello World Express!')
})

app.get('/about', (req, res) => {
    res.send('About Page')
})

app.get('/help', (req, res) => {
    res.send('Help Page')
})

app.get('/wether', (req, res) => {
    res.send('Wether Page')
})

app.listen('3000', () => {
    console.log('Server up on port 3000')
})