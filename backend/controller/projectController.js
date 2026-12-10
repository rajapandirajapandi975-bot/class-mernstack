const Project = require("../models/project");
const Client = require("../models/client");
const Team = require("../models/team");

// CREATE PROJECT
const createProject = async (req, res, next) => {
    try {

        const {
            projectName,
            description,
            client,
            teamMembers,
            startDate,
            dueDate,
            priority,
            status,
            progress
        } = req.body;

        // Check Client
        const clientExists = await Client.findById(client);

        if (!clientExists) {
            return res.status(404).json({
                success: false,
                message: "Client not found"
            });
        }

        // Check Team Members
        if (teamMembers?.length > 0) {
            const members = await Team.find({
                _id: { $in: teamMembers }
            });

            if (members.length !== teamMembers.length) {
                return res.status(400).json({
                    success: false,
                    message: "One or more team members not found"
                });
            }
        }

        // Check Dates
        if (new Date(dueDate) < new Date(startDate)) {
            return res.status(400).json({
                success: false,
                message: "Due date cannot be before start date"
            });
        }

        const project = await Project.create({
            projectName,
            description,
            client,
            teamMembers,
            startDate,
            dueDate,
            priority,
            status,
            progress,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL PROJECTS
const getProjects = async (req, res, next) => {
    try {

        const projects = await Project.find({
            createdBy: req.user.id
        })
            .populate("client", "name clientName email")
            .populate("teamMembers", "name email role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE PROJECT
const updateProject = async (req, res, next) => {
    try {

        const {
            id,
            projectName,
            description,
            client,
            teamMembers,
            startDate,
            dueDate,
            priority,
            status,
            progress
        } = req.body;

        if (new Date(dueDate) < new Date(startDate)) {
            return res.status(400).json({
                success: false,
                message: "Due date cannot be before start date"
            });
        }

        if (client) {
            const clientExists = await Client.findById(client);

            if (!clientExists) {
                return res.status(404).json({
                    success: false,
                    message: "Client not found"
                });
            }
        }

        if (teamMembers?.length > 0) {
            const members = await Team.find({
                _id: { $in: teamMembers }
            });

            if (members.length !== teamMembers.length) {
                return res.status(400).json({
                    success: false,
                    message: "One or more team members not found"
                });
            }
        }

        const updatedProject = await Project.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user.id
            },
            {
                projectName,
                description,
                client,
                teamMembers,
                startDate,
                dueDate,
                priority,
                status,
                progress
            },
            {
                new: true,
                runValidators: true
            }
        )
            .populate("client", "name clientName email")
            .populate("teamMembers", "name email role");

        if (!updatedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: updatedProject
        });

    } catch (error) {
        next(error);
    }
};


// DELETE PROJECT
const deleteProject = async (req, res, next) => {
    try {

        const { id } = req.body;

        const deletedProject = await Project.findOneAndDelete({
            _id: id,
            createdBy: req.user.id
        });

        if (!deletedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
            data: deletedProject
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};