const express = require("express");
const router = express.Router();

const {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");

router.post(
    "/createproject",
    authmiddleware,
    createProject
);

router.get(
    "/getprojects",
    authmiddleware,
    getProjects
);

router.patch(
    "/updateproject",
    authmiddleware,
    updateProject
);

router.delete(
    "/deleteproject",
    authmiddleware,
    deleteProject
);

module.exports = router;