const milestoneModel = require("../models/milstone_master");

// ✅ Get Milestone Details
const getMilestones = async (req, res) => {
  const milestone_id = req.params.milestone_id;
  const company_id = req.user.companyId;

  if (isNaN(milestone_id) || milestone_id < 0) {
    return res.status(400).json({
      success: false,
      error: true,
      message: "Invalid milestone_id, must be a non-negative integer",
    });
  }

  try {
    const result = await milestoneModel.getMilestonesFromDB(
      milestone_id,
      company_id
    );

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "No milestone found for the given milestone_id",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      message: "Milestone data fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Database error:", error);
    res
      .status(500)
      .json({ success: false, error: true, message: "Internal server error" });
  }
};

// ✅ Add or Update Milestone
const alterMilestoneDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1; // JWT user id or default 1
    const { milestone_name } = req.body;

    if (!milestone_name || milestone_name.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Milestone name cannot be empty!",
      });
    }

    const result = await milestoneModel.alterMilestoneDetails(req.body, userId);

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

// ✅ Delete Milestone
const deleteMilestone = async (req, res) => {
  try {
    const { milestone_id, company_id } = req.body;

    if (!milestone_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Milestone ID is required!",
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
    const result = await milestoneModel.deleteMilestone(
      milestone_id,
      company_id,
      deleted_by
    );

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
  getMilestones,
  alterMilestoneDetails,
  deleteMilestone,
};
