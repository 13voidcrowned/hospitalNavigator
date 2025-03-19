const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  patientID: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  ward: { type: String, required: true },
  allowedVisitors: { type: [String], default: [] },
});

module.exports = mongoose.model("Patient", PatientSchema);
