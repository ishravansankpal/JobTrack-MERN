
const Application = require("../models/Application");

// 1. Add a new job application
const createApplication = async (req, res) => {
    try {
        const application = new Application(req.body);

        const savedApplication = await application.save();

        res.status(201).json(savedApplication);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 2. Get all job applications with search and filtering
const getAllApplications = async (req, res) => {
    try {
        const { search, status } = req.query;

        let filter = {};

        // Search by company name or job role
        if (search) {
            filter.$or = [
                { company: { $regex: search, $options: "i" } },
                { role: { $regex: search, $options: "i" } }
            ];
        }

        // Filter by application status
        if (status) {
            filter.status = status;
        }

        const applications = await Application.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json(applications);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. Get a single job application by ID
const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);

    } catch (error) {
        res.status(400).json({
            message: "Invalid application ID"
        });
    }
};

// 4. Update a job application
const updateApplication = async (req, res) => {
    try {
        const updatedApplication = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(updatedApplication);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 5. Delete a job application
const deleteApplication = async (req, res) => {
    try {
        const deletedApplication = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!deletedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid application ID"
        });
    }
};

// 6. Get dashboard statistics
const getApplicationStats = async (req, res) => {
    try {
        const total = await Application.countDocuments();

        const applied = await Application.countDocuments({
            status: "Applied"
        });

        const interview = await Application.countDocuments({
            status: "Interview"
        });

        const selected = await Application.countDocuments({
            status: "Selected"
        });

        const rejected = await Application.countDocuments({
            status: "Rejected"
        });

        res.status(200).json({
            total,
            applied,
            interview,
            selected,
            rejected
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export all controller functions
module.exports = {
    createApplication,
    getAllApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getApplicationStats
};
