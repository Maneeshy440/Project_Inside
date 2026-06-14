const db = require("../../config/db.config");

function callSP(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

async function getEmployeeDetailsFromDB(emp_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query("CALL hsp_get_employee_details(?, ?)", [emp_id, company_id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
}

// ✅ Add or Update Employee Details
const alterEmployeeDetails = async (payload, userId) => {
  const {
    emp_id,
    employee_id,
    company_id,
    employee_name,
    employee_email,
    employee_contact,
    role_id,
    location_id,
    employee_type,
    employee_monthly_cost,
    employee_hourly_rate,
    employee_status,
  } = payload;

  try {
    const result = await callSP(
      "CALL hsp_alter_employee_details(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
        emp_id,
        employee_id,
        company_id,
        employee_name,
        employee_email,
        employee_contact,
        role_id,
        location_id,
        employee_type,
        employee_monthly_cost,
        employee_hourly_rate,
        employee_status,
        userId, // created_by
        userId, // updated_by
      ]
    );

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (emp_id === 0
          ? "Employee details inserted successfully!"
          : "Employee details updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Employee Details
const deleteEmployee = async (emp_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_employee_details(?,?,?)", [
      emp_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message || "Employee deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = { getEmployeeDetailsFromDB,alterEmployeeDetails, deleteEmployee };
