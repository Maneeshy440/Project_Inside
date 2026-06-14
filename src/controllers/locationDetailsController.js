const locationModel = require("../models/get_location_master");

// ✅ Get Location Details
const getLocationDetails = async (req, res) => {
  let location_id = req.params.location_id;
  let company_id = req.user.companyId;

  if (isNaN(location_id) || location_id < 0) {
    return res.status(400).json({
      success: false,
      error: true,
      message: "Invalid location_id, must be a non-negative integer",
    });
  }

  try {
    const result = await locationModel.getLocationDetailsFromDB(
      location_id,
      company_id
    );

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "No location found for the given location id",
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

// ✅ Add or Update Location
const alterLocationDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1; // JWT user id or default 1
    const result = await locationModel.alterLocationDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Location
const deleteLocation = async (req, res) => {
  try {
    const { location_id, company_id } = req.body;

    if (!location_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Location ID is required!!",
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
    const result = await locationModel.deleteLocation(
      location_id,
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
  getLocationDetails,
  alterLocationDetails,
  deleteLocation,
};
