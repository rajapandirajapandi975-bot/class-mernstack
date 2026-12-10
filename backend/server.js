const express=require("express")
const cors=require("cors")
const app=express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const taskRoutes=require("./routes/taskRoutes")
const projectRoutes = require("./routes/projectRoutes");
const clientRoutes = require("./routes/clientRoutes");
const teamRoutes = require("./routes/teamRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const errormiddleware=require("./middleware/errorHandlingMiddleware")
const limit=require("./middleware/ratelimitmiddleware")

const allowedorigins=["http://localhost:5173","https://class-mernstack.vercel.app"]
const corsOption={
    origin:function(origin,callback){
        if(!origin){
        return callback(null,true)
    }
    if(allowedorigins.includes(origin)){
        callback(null,true)
    }else{
        callback(new Error("Not allowed by CORS"))
    }
},
methods:["GET","POST","PUT","DELETE","PATCH"],
allowedHeaders:["content-Type","Authorization"]
}

app.use(cors(corsOption))
app.use(express.json())

//app.use(limit)
app.use("/api/users",limit, userRoutes);
app.use("/api/auth",limit, authRoutes)
app.use("/api/tasks", limit, taskRoutes);
app.use("/api/projects", limit, projectRoutes);
app.use("/api/clients", limit, clientRoutes);
app.use("/api/team", limit, teamRoutes);
app.use("/api/settings", limit, settingsRoutes);
app.use(errormiddleware)

app.get("/api/get", (req, res) => {
res.send("Backend API is working successfully!");
});

app.listen(5001,()=>{
    console.log("Server is running on server 5001")
    console.log("success")
})