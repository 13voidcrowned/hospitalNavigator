const mongoose = require("mongoose");

const BeaconSchema = new mongoose.Schema({
  beaconID: { type: String, unique: true, required: true },
  location: { type: String, required: true },
  floor: { type: String, required: true },
});

module.exports = mongoose.model("Beacon", BeaconSchema);
