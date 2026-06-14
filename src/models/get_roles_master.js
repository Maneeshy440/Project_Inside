const db = require("../../config/db.config");

function callSP(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

async function getRoleDetailsFromDB(company_id) {
  return new Promise((resolve, reject) => {
    db.query("CALL hsp_get_role(?)", [company_id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
}

// ✅ Add or Update Role
const alterRoleDetails = async (payload, userId) => {
  const { role_id, company_id, role_name, role_description, group_name } =
    payload;

  try {
    const result = await callSP("CALL hsp_alter_role_master(?,?,?,?,?,?,?)", [
      role_id,
      company_id,
      role_name,
      role_description,
      group_name,
      userId, // created_by
      userId, // updated_by
    ]);

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (role_id === 0
          ? "Role added successfully!"
          : "Role updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Role
const deleteRole = async (role_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_role_master(?,?,?)", [
      role_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message || "Role deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = { getRoleDetailsFromDB, deleteRole, alterRoleDetails };
