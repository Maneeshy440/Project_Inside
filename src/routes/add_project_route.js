const express = require("express");
const router = express.Router();
const projectController = require("../controllers/add_project_controller");
const {verifyJwt} = require('../middleware/jwtAuth');

router.post("/add",verifyJwt, projectController.createProject);

router.get("/getAll",verifyJwt, projectController.getAllProjects);

router.put("/delete",verifyJwt, projectController.deactivateProject);

router.put("/update",verifyJwt, projectController.updateProject);


module.exports = router;
