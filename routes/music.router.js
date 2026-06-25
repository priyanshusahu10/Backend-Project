const express = require('express')
const musicRoutes = require('../controller/music.controller')
const router = express.Router();
const multer  = require('multer')
const upload = multer({storage:multer.memoryStorage()
})

router.post('/upload',upload.single('music'), musicRoutes.createMusic)
router.post('/album',musicRoutes.createAlbum)

module.exports = router;