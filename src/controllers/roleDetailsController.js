const { getRoleDetailsFromDB } = require("../models/get_roles_master");
const roleModel = require("../models/get_roles_master");

const getRoleDetails = async (req, res) => {
  let company_id = req.user.companyId;
  try {
    const result = await getRoleDetailsFromDB(company_id);
    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No data found!",
      });
    }
    return res.status(200).json({
      success: true,
      error: false,
      message: "Data fetched successfully!",
      data: result,
    });
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Internal error" });
  }
};

// ✅ Add or Update Role
const alterRoleDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1; // From JWT
    const { role_name, group_name, company_id } = req.body;

    // ✅ Validate mandatory fields
    if (!role_name || role_name.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Role name cannot be empty!",
      });
    }

    if (!group_name || group_name.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Group name cannot be empty!",
      });
    }

    if (!company_id || isNaN(company_id)) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Company ID is required",
      });
    }

    const result = await roleModel.alterRoleDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Role
const deleteRole = async (req, res) => {
  try {
    const { role_id, company_id } = req.body;

    if (!role_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Role ID is required!",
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
    const result = await roleModel.deleteRole(role_id, company_id, deleted_by);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

module.exports = {
  getRoleDetails,
  alterRoleDetails,
  deleteRole,
};
