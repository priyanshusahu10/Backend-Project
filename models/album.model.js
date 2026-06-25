const mongoose = require('mongoose')

const modelSchema = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    music:[{
        type:mongoose.Schema.ObjectId,
        ref:'music'
    }],
    artist:{
        type:mongoose.Schema.ObjectId,
        ref:'user',
        required:true
    }
})


const albumSchema = mongoose.model('album' , modelSchema)

module.exports = albumSchema;