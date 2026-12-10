const ratelimit=require("express-rate-limit")

const limiter=ratelimit({
    windowMs:1*60*1000,
    limit:30,
    message:{
        success:false,
        message:"To many requests.Try after somtime"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})
module.exports=limiter;