const mongoose = require("mongoose");

const NavigationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  geoData: { type: Object, required: true }, // Stores GeoJSON data
});

module.exports = mongoose.model("Navigation", NavigationSchema);
