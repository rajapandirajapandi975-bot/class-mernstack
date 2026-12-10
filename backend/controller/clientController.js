const Client = require("../models/client");

// CREATE CLIENT
const createClient = async (req, res, next) => {
    try {
        const { name, email, phone, company, address, status } = req.body;

        const client = await Client.create({
            name,
            email,
            phone,
            company,
            address,
            status,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Client created successfully",
            data: client
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL CLIENTS
const getClients = async (req, res, next) => {
    try {
        const clients = await Client.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: clients
        });

    } catch (error) {
        next(error);
    }
};


// GET SINGLE CLIENT
const getClientData = async (req, res, next) => {
    try {
        const { id } = req.params;

        const client = await Client.findOne({
            _id: id,
            createdBy: req.user.id
        });

        if (!client) {
            return res.status(404).json({
                success: false,
                message: "Client not found"
            });
        }

        res.status(200).json({
            success: true,
            data: client
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE CLIENT
const updateClient = async (req, res, next) => {
    try {
        const { id, name, email, phone, company, address, status } = req.body;

        const client = await Client.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user.id
            },
            {
                name,
                email,
                phone,
                company,
                address,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!client) {
            return res.status(404).json({
                success: false,
                message: "Client not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Client updated successfully",
            data: client
        });

    } catch (error) {
        next(error);
    }
};


// DELETE CLIENT
const deleteClient = async (req, res, next) => {
    try {
        const { id } = req.body;

        const client = await Client.findOneAndDelete({
            _id: id,
            createdBy: req.user.id
        });

        if (!client) {
            return res.status(404).json({
                success: false,
                message: "Client not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Client deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createClient,
    getClients,
    getClientData,
    updateClient,
    deleteClient
};