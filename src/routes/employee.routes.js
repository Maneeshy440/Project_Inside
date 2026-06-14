const express = require("express");

const router = express.Router();

const {
  getEmployeeDetails,
  alterEmployeeDetails,
  deleteEmployee,
} = require("../controllers/employeeDetailsController");
const { verifyJwt } = require('../middleware/jwtAuth');

router.get("/:emp_id",verifyJwt, getEmployeeDetails);

router.post("/add_update",verifyJwt, alterEmployeeDetails);

router.delete("/delete",verifyJwt, deleteEmployee);

module.exports = router;