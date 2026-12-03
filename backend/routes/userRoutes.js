const express = require("express")
const router = express.Router();

const {getusers,getuserdata} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.get("/getuserdata",
authmiddleware,
getuserdata
)

module.exports=router
