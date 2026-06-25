const musicModel = require('../models/music.model')
const {uploadFile} = require('../storage/storage.service')
const jwt = require('jsonwebtoken')
const albumSchema = require('../models/album.model')

async function createMusic(req,res){
    const token = req.cookies.token

    if(!token){
        res.status(401).json({
            message:"Unauthorize Access"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SCRETE)
        if(decoded.role !== "artist"){
            return res.status(403).json({
                message:"User cannot access"
            })
        }
    

    const {title} = req.body
    const file = req.file
    

    const result = await uploadFile(file.buffer.toString('base64'))
    console.log(result)
    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id,
    })

    res.status(201).json({
        message:"Music created successfully",
        music:{
            id:music._id
            ,uri:music.uri,
            title:music.title,
            artist:music.artist
        }
    })
    }
    catch(error){
        console.log(error)
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
}

async function createAlbum(req,res){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SCRETE)
        if(decoded.role !== 'artist'){
            return res.status(401).json({
                message:"User cannot access"
            })
        }
        const {title , musicId} = req.body;

        const album = await albumSchema.create({
            title,
            artist: decoded.id,
            music:musicId
        })
        res.status(201).json({
            message:"Album created successfully",
            album:{
                id:album._id,
                title:album.title,
                artist:album.artist,
                music:album.music
            }
        })

    }
    catch(err){
            console.log(err)
            return res.status(401).json({
                message:"Unauthorized"
            })
    }
}



module.exports = {createMusic, createAlbum}
