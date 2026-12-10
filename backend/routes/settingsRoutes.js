const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    getSettings,
    updateProfile,
    updateSettings,
    changePassword
} = require("../controller/settingsController");


router.get("/getsettings", authmiddleware, getSettings);

router.patch("/updateprofile", authmiddleware, updateProfile);

router.patch("/updatesettings", authmiddleware, updateSettings);

router.patch("/changepassword", authmiddleware, changePassword);


module.exports = router;