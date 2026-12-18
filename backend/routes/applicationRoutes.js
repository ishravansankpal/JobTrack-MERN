
const express = require("express");

const router = express.Router();

const {
    createApplication,
    getAllApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getApplicationStats
} = require("../controllers/applicationController");

// Get dashboard statistics
router.get("/stats", getApplicationStats);

// Create a new application
router.post("/", createApplication);

// Get all applications
router.get("/", getAllApplications);

// Get a single application by ID
router.get("/:id", getApplicationById);

// Update an application
router.put("/:id", updateApplication);

// Delete an application
router.delete("/:id", deleteApplication);

module.exports = router;
