const User = require("../models/user")

const getusers=async(req,res) => {
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success : true,
            message : "Data Fetched",
            data : users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

const getuserdata=async(req,res)=>{
    try{
        const userdata=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success : true,
            message : "User Data Fetched",
            data :userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

module.exports={getusers,getuserdata}