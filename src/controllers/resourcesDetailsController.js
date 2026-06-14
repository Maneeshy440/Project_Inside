const resourceModel = require("../models/get_resource_master");

// ✅ Get Resource Details
const getResourceDetails = async (req, res) => {
  let resource_id = req.params.resource_id;
  let company_id = req.user.companyId;

  if (isNaN(resource_id) || resource_id < 0) {
    return res.status(400).json({
      success: false,
      error: true,
      message: "Invalid resource_id, must be a non-negative integer",
    });
  }

  try {
    const result = await resourceModel.getResourceDetailsFromDB(
      resource_id,
      company_id
    );

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "No resource found for the given resource id",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      message: "Data fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Database error:", error);
    res
      .status(500)
      .json({ success: false, error: true, message: "Internal server error" });
  }
};

// ✅ Add or Update Resource
const alterResourceDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1;
    const result = await resourceModel.alterResourceDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Resource
const deleteResource = async (req, res) => {
  try {
    const { resource_id, company_id } = req.body;

    if (!resource_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Resource ID is required!",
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
    const result = await resourceModel.deleteResource(
      resource_id,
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

module.exports = {
  getResourceDetails,
  alterResourceDetails,
  deleteResource,
};
