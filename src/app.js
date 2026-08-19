const express = require ('express')

const app = express()

app.get('', (req, res) => {
    res.send('Hello World Express!')
})

app.get('/about', (req, res) => {
    res.send('<h1>About</h1>')
})

app.get('/help', (req, res) => {
    res.send('Help Page')
})

app.get('/weather', (req, res) => {
    res.send({ forecast: 'overcast', location: 'Nova Iguaçu'})
})

app.listen('3000', () => {
    console.log('Server up on port 3000')
})