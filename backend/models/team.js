const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    skills: [{
        type: String
    }],

    availability: {
        type: String,
        enum: ["Available", "Busy", "On Leave"],
        default: "Available"
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Team", teamSchema);