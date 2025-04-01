require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure MONGO_URI is defined
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("❌ Error: MONGO_URI is not defined in .env file");
  process.exit(1);
}

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));
  app.get("/", (req, res) => {
    res.send("Hospital Navigator API is running 🚀");
  });

  // Import User Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
const patientRoutes = require("./routes/patientRoutes");
app.use("/api/patients", patientRoutes);
const hospitalRoutes = require("./routes/hospitalRoutes");
app.use("/api/hospitals", hospitalRoutes);
const navigationRoutes = require("./routes/navigationRoutes");
app.use("/api/navigations",navigationRoutes);
// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

