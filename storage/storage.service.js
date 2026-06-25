const {ImageKit} = require('@imagekit/nodejs')

const ImageClient = new ImageKit({
    privateKey: "private_8e7hP1ANXVg7mIy3cWp9hFYL2VQ="
})

async function uploadFile(file){
    const result = await ImageClient.files.upload({
        file,
        fileName:"music"+ Date.now(),
        folder:"yt-backend/music"
    })

    return result;
}


module.exports = {uploadFile}