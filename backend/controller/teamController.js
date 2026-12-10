const Team = require("../models/team");

// CREATE TEAM MEMBER
const createTeam = async (req, res, next) => {
    try {
        const {
            name,
            email,
            phone,
            role,
            department,
            skills,
            availability
        } = req.body;

        const team = await Team.create({
            name,
            email,
            phone,
            role,
            department,
            skills,
            availability,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Team member added successfully",
            data: team
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL TEAM MEMBERS
const getTeam = async (req, res, next) => {
    try {
        const team = await Team.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: team
        });

    } catch (error) {
        next(error);
    }
};


// GET SINGLE TEAM MEMBER
const getTeamData = async (req, res, next) => {
    try {
        const { id } = req.params;

        const team = await Team.findOne({
            _id: id,
            createdBy: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            data: team
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TEAM MEMBER
const updateTeam = async (req, res, next) => {
    try {
        const {
            id,
            name,
            email,
            phone,
            role,
            department,
            skills,
            availability
        } = req.body;

        const team = await Team.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user.id
            },
            {
                name,
                email,
                phone,
                role,
                department,
                skills,
                availability
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            data: team
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TEAM MEMBER
const deleteTeam = async (req, res, next) => {
    try {
        const { id } = req.body;

        const team = await Team.findOneAndDelete({
            _id: id,
            createdBy: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTeam,
    getTeam,
    getTeamData,
    updateTeam,
    deleteTeam
};