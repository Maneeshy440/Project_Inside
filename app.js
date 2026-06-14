const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const helloRoutes = require('./src/routes/hello.routes');
const errorHandler = require('./src/middleware/errorHandler');
const routes = require('./src/routes/routes');
const otherCostRoutes = require("./src/routes/otherCost.routes");
const milestonesRoutes = require("./src/routes/milestones.routes");
const getClientDetailsRoutes = require("./src/routes/client.routes");
const getLocationDetailsRoutes = require("./src/routes/location.routes");
const getResourceDetailsRoutes = require("./src/routes/resources.routes");
const getEmployeeDetailsRoutes = require("./src/routes/employee.routes.js");
const getRoleDetailsRoutes = require("./src/routes/role.route.js");
const addProject = require("./src/routes/add_project_route.js");
const Project_Reports = require("./src/routes/report_routes.js");
// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', helloRoutes);
app.use('/api', routes); // Use a prefix for your main routes
app.use("/api/otherCost", otherCostRoutes);
app.use("/api/milestones", milestonesRoutes);
app.use("/api/getClientDetails", getClientDetailsRoutes);
app.use("/api/getLocationDetails", getLocationDetailsRoutes);
app.use("/api/getResourcesDetails", getResourceDetailsRoutes);
app.use("/api/getEmployeeDetails", getEmployeeDetailsRoutes);
app.use("/api/roleDetails", getRoleDetailsRoutes);
app.use("/api/projectDetails", addProject);
app.use("/api/report", Project_Reports);

app.use('/src/uploads/company_logo', express.static('src/uploads/company_logo'));

// Error Handler
app.use(errorHandler);

module.exports = app;