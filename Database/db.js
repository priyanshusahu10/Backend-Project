const mongoose = require('mongoose');
const MongoConnect = mongoose.connect


const connectDB = async () => {
    try {
        await MongoConnect(process.env.MONGO_URL)
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

module.exports = connectDB;