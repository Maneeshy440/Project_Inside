const employeeModel = require("../models/get_employee_master");

// ✅ Get Employee Details
const getEmployeeDetails = async (req, res) => {
  let emp_id = req.params.emp_id;
  let company_id = req.user.companyId;  

  console.log("Decoded token:", req.user);

  if (isNaN(emp_id) || emp_id < 0) {
    return res
      .status(400)
      .json({ error: "Invalid emp_id or must be a non-negative integer" });
  }

  try {
    const result = await employeeModel.getEmployeeDetailsFromDB(emp_id, company_id);
    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No Employees found for the given employee id",
      });
    }
    return res.status(200).json({
      success: true,
      error: false,
      message: "Data fetch successfully",
      data: result,
    });
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Internal error" });
  }
};

// ✅ Add or Update Employee
const alterEmployeeDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1; // JWT user id or default 1
    const result = await employeeModel.alterEmployeeDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Employee
const deleteEmployee = async (req, res) => {
  try {
    const { emp_id, company_id } = req.body;

    if (!emp_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Emp ID is required!!",
      });
    }

    if (!company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Company ID is required!",
      });
    }

    const deleted_by = req.user?.userId || 1;
    const result = await employeeModel.deleteEmployee(
      emp_id,
      company_id,
      deleted_by
    );

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Export all
module.exports = { 
  getEmployeeDetails, 
  alterEmployeeDetails, 
  deleteEmployee 
};
