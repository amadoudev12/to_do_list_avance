const express = require('express')
const { postUser } = require('../controllers/auth.controller')
const route = express.Router()

route.post('/',postUser)

module.exports = route