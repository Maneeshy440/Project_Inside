const otherCostModel = require("../models/other_cost_master");

// ✅ Get Other Cost Details
const getOtherCostDetails = async (req, res) => {
  const ocm_id = req.params.ocm_id;
  const company_id = req.user.companyId;

  if (isNaN(ocm_id) || ocm_id < 0) {
    return res.status(400).json({
      success: false,
      error: true,
      message: "Invalid ocm_id, must be a non-negative integer",
    });
  }

  try {
    const result = await otherCostModel.getOtherCostDetailsFromDB(
      ocm_id,
      company_id
    );

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "No record found for the given ocm_id",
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

// ✅ Add or Update Other Cost
const alterOtherCostDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1; // JWT user id or default 1
    const { cost_type, amount, remark, date_details } = req.body;

    // 🔍 Validation
    if (!cost_type || cost_type.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Cost Type cannot be empty!",
      });
    }

    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Amount must be a positive number!",
      });
    }

    if (remark === 1 && (!date_details || date_details.trim() === "")) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Date is required when Remark is DATE (1)!",
      });
    }

    const result = await otherCostModel.alterOtherCostDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    console.error("Controller error:", err);
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Other Cost
const deleteOtherCost = async (req, res) => {
  try {
    const { ocm_id, company_id } = req.body;

    if (!ocm_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Other Cost ID is required!",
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
    const result = await otherCostModel.deleteOtherCost(
      ocm_id,
      company_id,
      deleted_by
    );

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    console.error("Controller error:", err);
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Add or Update Payment Mode
const alterPaymentMode = async (req, res) => {
  try {
    const userId = req.user?.userId || 1;
    const { company_id, payment_mode_name } = req.body;

    if (!company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Company ID is required!",
      });
    }

    if (!payment_mode_name) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Payment Mode name is required!",
      });
    }

    const result = await otherCostModel.alterPaymentMode(req.body, userId);

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({
      success: false,
      error: true,
      message: err.message,
    });
  }
};

// ✅ Delete Payment Mode
const deletePaymentMode = async (req, res) => {
  try {
    const { payment_mode_id, company_id } = req.body;

    if (!payment_mode_id || !company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Payment Mode ID and Company ID are required!",
      });
    }

    const deleted_by = req.user?.userId || 1;
    const result = await otherCostModel.deletePaymentMode(
      payment_mode_id,
      company_id,
      deleted_by
    );

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({
      success: false,
      error: true,
      message: err.message,
    });
  }
};

module.exports = {
  getOtherCostDetails,
  alterOtherCostDetails,
  deleteOtherCost,
  alterPaymentMode,
  deletePaymentMode,
};
