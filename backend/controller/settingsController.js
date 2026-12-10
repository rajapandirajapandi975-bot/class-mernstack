const User = require("../models/user");
const bcrypt = require("bcrypt");

// GET USER SETTINGS
const getSettings = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE PROFILE
const updateProfile = async (req, res, next) => {
    try {
        const { name, email, age } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                email,
                age
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE SETTINGS
const updateSettings = async (req, res, next) => {
    try {
        const { theme, notifications, dateFormat, timezone } = req.body;

        const updateData = {};

        if (theme !== undefined) {
            if (!["light", "dark"].includes(theme)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid theme"
                });
            }

            updateData["settings.theme"] = theme;
        }

        if (notifications !== undefined) {
            const allowedFields = [
                "taskReminder",
                "projectReminder",
                "statusUpdates",
                "teamActivity"
            ];

            for (const key of allowedFields) {
                if (typeof notifications[key] === "boolean") {
                    updateData[`settings.notifications.${key}`] =
                        notifications[key];
                }
            }
        }

        if (dateFormat !== undefined) {
            if (!["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"].includes(dateFormat)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid date format"
                });
            }

            updateData["settings.dateFormat"] = dateFormat;
        }

        if (timezone !== undefined) {
            updateData["settings.timezone"] = timezone;
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Settings updated successfully",
            data: user.settings
        });

    } catch (error) {
        next(error);
    }
};


// CHANGE PASSWORD
const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Both passwords are required"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 6 characters"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getSettings,
    updateProfile,
    updateSettings,
    changePassword
};