const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type : String,
        required : true,
        trim : true,
        minlength : [3,"Name should be more than 3 characters"]

    },
    email:{
        type : String,
        required : true,
        lowercase : true,
        trim :true,
        unique : true
    },
    password: {
        type : String,
        required : true,
        trim : true,
        minlength : [8,"Password must atleast 8 characters"]
    },
    age: {
        type : Number,
        required : true
    },
    role:{
        type : String,
        default: "user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports = mongoose.model("User", userSchema);