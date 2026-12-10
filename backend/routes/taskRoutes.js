const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");

// CREATE TASK
router.post("/createtask",
    authmiddleware,
    createTask
);

// GET ALL TASKS
router.get("/gettasks",
    authmiddleware,
    getTasks
);


// UPDATE TASK
router.patch("/updatetask",
    authmiddleware,
    updateTask
);

// DELETE TASK
router.delete("/deletetask",
    authmiddleware,
    deleteTask
);


module.exports = router;