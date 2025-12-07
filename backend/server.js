const express = require('express')
const app = express()
const port = 5000
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/user', require('../backend/routes/auth.route'))
app.listen(port, () => console.log('le serveur est en marche'))
