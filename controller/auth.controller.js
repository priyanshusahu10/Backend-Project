const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req,res){
    const {username , email , password , role="user"} = req.body
          console.log(req.body)

    const IsuserExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(IsuserExist){
        return res.status(409).json({
            message:"User Already Exist"
        })
    }
    
        const hash = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            username,
            email,
            password: hash,
            role,
        })
        

    const token = jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SCRETE)

    res.cookie("token",token)

    res.status(201).json({
        message:"User registered Succesfully",

        user:{  
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })
}

async function LoginUser(req,res){
    const {username , email , password} = req.body;
    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(!user){
        return res.status(401).json({
            message:"User not exist"
        })
    }
    const IspasswordValid = await bcrypt.compare(password, user.password)

    if(!IspasswordValid){
        return res.status(401).json({
            message:"Invaild Credentials"
            
        })
        console.log("User not exist")
    }

    const token = jwt.sign({
        id:user._id,
        role:user.role,
    },process.env.JWT_SCRETE)

    res.cookie("token", token)
    res.status(200).json({
        message:"User Login Successfully",
        user:{
            id: user._id,
            username:user.username,
            email:user.email,
            role:user.role,

        }
        
    })
    console.log("User exist")


}


module.exports = {registerUser, LoginUser}

