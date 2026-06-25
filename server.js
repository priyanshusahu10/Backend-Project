const express = require('express');
const app = require('./app')
require('dotenv').config()
const connectDB = require('./Database/db')

const PORT = process.env.PORT

app.listen(PORT,async () => {
    await connectDB()
    console.log(`Server is running on port ${PORT}`);
})