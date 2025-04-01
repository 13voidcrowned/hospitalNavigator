const express = require("express");
const router = express.Router();
const Navigation = require("../backend/models/Navigation");

// Create a new navigation entry
router.post("/", async (req, res) => {
    try {
        const { name, geoData } = req.body;
        const newNavigation = new Navigation({ name, geoData });
        await newNavigation.save();
        res.status(201).json({ message: "Navigation entry created", data: newNavigation });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all navigation entries
router.get("/", async (req, res) => {
    try {
        const navigationData = await Navigation.find();
        res.status(200).json(navigationData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single navigation entry by ID
router.get("/:id", async (req, res) => {
    try {
        const navigationEntry = await Navigation.findById(req.params.id);
        if (!navigationEntry) {
            return res.status(404).json({ message: "Navigation entry not found" });
        }
        res.status(200).json(navigationEntry);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a navigation entry by ID
router.put("/:id", async (req, res) => {
    try {
        const updatedEntry = await Navigation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedEntry) {
            return res.status(404).json({ message: "Navigation entry not found" });
        }
        res.status(200).json({ message: "Navigation entry updated", data: updatedEntry });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a navigation entry by ID
router.delete("/:id", async (req, res) => {
    try {
        const deletedEntry = await Navigation.findByIdAndDelete(req.params.id);
        if (!deletedEntry) {
            return res.status(404).json({ message: "Navigation entry not found" });
        }
        res.status(200).json({ message: "Navigation entry deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;