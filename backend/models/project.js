const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    projectName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client",
        required: true
    },

    teamMembers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }],

    startDate: {
        type: Date,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    progress: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);