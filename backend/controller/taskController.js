const Task = require("../models/task");
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        const newTask = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: newTask
        });

    } catch (error) {
        next(error);
    }
};

const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            createdBy: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.body;

        const deletedTask = await Task.findOneAndDelete({
            _id: id,
            createdBy: req.user.id
        });

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: deletedTask
        });

    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const { id, title, description, status, priority, dueDate } = req.body;

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user.id
            },
            {
                title,
                description,
                status,
                priority,
                dueDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
};

module.exports={createTask,getTasks,deleteTask,updateTask}