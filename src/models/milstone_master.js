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

async function getMilestonesFromDB(milestone_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL hsp_get_milestones(?,?)",
      [milestone_id, company_id],
      (err, results) => {
        if (err) return reject(err);

        resolve(results[0]);
      }
    );
  });
}

// ✅ Add or Update Milestone
const alterMilestoneDetails = async (payload, userId) => {
  const {
    milestone_id,
    company_id,
    milestone_project_type,
    milestone_name,
    milestone_description,
  } = payload;

  try {
    const result = await callSP(
      "CALL hsp_alter_milestone_master(?,?,?,?,?,?,?)",
      [
        milestone_id,
        company_id,
        milestone_project_type,
        milestone_name,
        milestone_description,
        userId, // created_by
        userId, // updated_by
      ]
    );

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (milestone_id === 0
          ? "Milestone added successfully!"
          : "Milestone updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Milestone
const deleteMilestone = async (milestone_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_milestone_master(?,?,?)", [
      milestone_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message || "Milestone deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getMilestonesFromDB,
  alterMilestoneDetails,
  deleteMilestone,
};
