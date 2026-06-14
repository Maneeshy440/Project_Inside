const db = require("../../config/db.config");

// Common function for executing stored procedures
function callSP(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

// ✅ Get Resource Details
async function getResourceDetailsFromDB(resource_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL hsp_get_resources_master(?, ?)",
      [resource_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
}

// ✅ Add or Update Resource
const alterResourceDetails = async (payload, userId) => {
  const {
    resource_id,
    company_id,
    resource_name,
    resource_status,
    resource_descriptions,
  } = payload;

  try {
    const result = await callSP("CALL hsp_alter_resource_master(?,?,?,?,?,?,?)", [
      resource_id,
      company_id,
      resource_name,
      resource_status,
      resource_descriptions,
      userId, // created_by
      userId, // updated_by
    ]);

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (resource_id === 0
          ? "Resource added successfully!"
          : "Resource updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Resource
const deleteResource = async (resource_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_resource_master(?,?,?)", [
      resource_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message || "Resource deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getResourceDetailsFromDB,
  alterResourceDetails,
  deleteResource,
};
