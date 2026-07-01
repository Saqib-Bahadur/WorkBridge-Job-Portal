const express = require("express");
const Application = require("../models/Application");

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Application Routes Working");
});
// Apply for a job
router.post("/apply/:jobId", async (req, res) => {
  try {

    const { userId } = req.body;

    // Optional: Prevent duplicate applications
    const alreadyApplied = await Application.findOne({
      userId,
      jobId: req.params.jobId,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "You have already applied for this job.",
      });
    }

    const application = await Application.create({
      userId,
      jobId: req.params.jobId,
    });

    res.status(201).json({
      message: "Applied successfully",
      application,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get my applications
router.get("/my-applications", async (req, res) => {
  try {

    const { userId } = req.query;

    const applications = await Application.find({
      userId,
    }).populate("jobId");

    res.status(200).json(applications);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get applicants of a job
router.get("/applicants/:jobId", async (req, res) => {
  try {

    const applicants = await Application.find({
      jobId: req.params.jobId,
    }).populate("userId");

    res.status(200).json(applicants);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Update application status
router.patch("/status/:applicationId", async (req, res) => {
  try {

    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.applicationId,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    res.status(200).json({
      message: "Status updated",
      updatedApplication,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;