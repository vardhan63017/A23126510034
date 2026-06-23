const express = require("express");
const app = express();

const Log = require("../logging-middleware/logger");
const { getDepots, getVehicles } = require("./schedular");

app.use(express.json());

// Logging Middleware
app.use(async (req, res, next) => {
  try {
    await Log("backend", "info", "middleware", `${req.method} ${req.url}`);
  } catch (err) {
    console.log("Logging failed");
  }
  next();
});

// Home Route
app.get("/", (req, res) => {
  res.send("Vehicle Scheduler API");
});

// Scheduler Route
app.get("/schedule", async (req, res) => {
  try {
    await Log("backend", "info", "route", "Fetching depots and vehicles");

    const depotData = await getDepots();
    const vehicleData = await getVehicles();

    const availableHours = depotData.depots[0].MechanicHours;

    const vehicles = vehicleData.vehicles;

    // Sort by impact per duration ratio
    vehicles.sort((a, b) => b.Impact / b.Duration - a.Impact / a.Duration);

    let usedHours = 0;
    let selectedVehicles = [];

    for (const vehicle of vehicles) {
      if (usedHours + vehicle.Duration <= availableHours) {
        selectedVehicles.push(vehicle);
        usedHours += vehicle.Duration;
      }
    }

    await Log("backend", "info", "service", "Vehicle scheduling completed");

    res.status(200).json({
      availableHours,
      usedHours,
      totalVehicles: selectedVehicles.length,
      selectedVehicles,
    });
  } catch (err) {
    await Log("backend", "error", "handler", err.message);

    res.status(500).json({
      message: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
