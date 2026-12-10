const express = require("express");
const router = express.Router();

const {
    createTeam,
    getTeam,
    getTeamData,
    updateTeam,
    deleteTeam
} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/createteam", authmiddleware, createTeam);

router.get("/getteam", authmiddleware, getTeam);

router.get("/getteamdata/:id", authmiddleware, getTeamData);

router.patch("/updateteam", authmiddleware, updateTeam);

router.delete("/deleteteam", authmiddleware, deleteTeam);

module.exports = router;