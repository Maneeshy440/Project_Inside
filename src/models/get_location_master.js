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

// ✅ Get Location Details
async function getLocationDetailsFromDB(location_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL hsp_get_location(?,?)",
      [location_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
}

// ✅ Add or Update Location
const alterLocationDetails = async (payload, userId) => {
  const { location_id, company_id, location_name } = payload;

  try {
    const result = await callSP("CALL hsp_alter_location_master(?,?,?,?,?)", [
      location_id,
      company_id,
      location_name,
      userId,
      userId,
    ]);

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (location_id === 0
          ? "Location added successfully!"
          : "Location updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Location
const deleteLocation = async (location_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_location_master(?,?,?)", [
      location_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message || "Location deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getLocationDetailsFromDB,
  alterLocationDetails,
  deleteLocation,
};
