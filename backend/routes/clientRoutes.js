const express = require("express");
const router = express.Router();

const {
    createClient,
    getClients,
    getClientData,
    updateClient,
    deleteClient
} = require("../controller/clientController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/createclient", authmiddleware, createClient);

router.get("/getclients", authmiddleware, getClients);

router.get("/getclientdata/:id", authmiddleware, getClientData);

router.patch("/updateclient", authmiddleware, updateClient);

router.delete("/deleteclient", authmiddleware, deleteClient);

module.exports = router;