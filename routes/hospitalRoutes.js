const express = require("express");
const Hospital = require("../backend/models/Hospital"); // Ensure the path is correct based on your project structure

const router = express.Router();

// Create a new hospital
router.post("/", async (req, res) => {
    try {
        const { name, address, departments } = req.body;
        const hospital = new Hospital({ name, address, departments });
        await hospital.save();
        res.status(201).json(hospital);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all hospitals
router.get("/", async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        res.json(hospitals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a specific hospital by ID
router.get("/:id", async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);
        if (!hospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }
        res.json(hospital);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a hospital by ID
router.put("/:id", async (req, res) => {
    try {
        const { name, address, departments } = req.body;
        const hospital = await Hospital.findByIdAndUpdate(
            req.params.id,
            { name, address, departments },
            { new: true, runValidators: true }
        );
        if (!hospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }
        res.json(hospital);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a hospital by ID
router.delete("/:id", async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndDelete(req.params.id);
        if (!hospital) {
            return res.status(404).json({ message: "Hospital not found" });
        }
        res.json({ message: "Hospital deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
