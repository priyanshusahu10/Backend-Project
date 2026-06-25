const express = require('express');
const authRoute = require('./routes/auth.route')
const cookie = require('cookie-parser');
const cookieParser = require('cookie-parser');
const musicRoutes = require('./routes/music.router')


const app = express();
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoute)
app.use('/api/music', musicRoutes)


module.exports = app;