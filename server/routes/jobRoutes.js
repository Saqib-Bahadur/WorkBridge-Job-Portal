const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// GET ALL JOBS
router.get("/jobs", async (req,res)=>{
    try{
        const jobs = await Job.find();
        res.status(200).json(jobs);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

// POST JOBS
router.post("/jobs", async(req,res)=>{
    try{
        const job = await Job.create(req.body);
        res.status(201).json({
            message:"Job created successfully",
            job
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

//GET JOB BY ID
router.put("/jobs/:id", async(req,res)=>{
    try{
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.status(200).json({
            message:"Job updated",
            updatedJob
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

// DELETE JOB
router.delete("/jobs/:id", async(req,res)=>{
    try{
        await Job.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message:"Job deleted successfully"
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

module.exports = router;