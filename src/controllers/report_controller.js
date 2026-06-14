const projectReportModel = require("../models/report_model");

module.exports = {
  getProfitLossReport: async (req, res) => {
    const { project_id, company_id } = req.body;

    // ✅ Input validation
    if (!project_id || !company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Missing required parameters: project_id or company_id",
      });
    }

    try {
      const report =
        await projectReportModel.getProjectProfitLossReport(
          project_id,
          company_id
        );

      if (!report || report.length === 0) {
        return res.status(404).json({
          success: false,
          error: true,
          message: "No project profit/loss report found.",
          data:[],
        });
      }

      return res.status(200).json({
        success: true,
        error: false,
        message: "Project profit/loss report fetched successfully.",
        data: report,
      });
    } catch (error) {
      console.error("Error in getProfitLossReport:", error);
      return res.status(500).json({
        success: false,
        error: true,
        message: "Database error while fetching project profit/loss report.",
      });
    }
  },

  
  getOtherCostReport: async (req, res) => {
    const { project_id, company_id } = req.body;

    if (!project_id || !company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Missing required parameters: project_id or company_id",
      });
    }

    try {
      const report =
        await projectReportModel.getProjectOtherCostReport(
          project_id,
          company_id
        );

      if (!report || report.length === 0) {
        return res.status(404).json({
          success: false,
          error: true,
          message: "There is no Other/Expense Cost report for the selected project.",
          data:[],
        });
      }

      return res.status(200).json({
        success: true,
        error: false,
        messge: "Project other cost report fetched successfully.",
        data: report,
      });
    } catch (error) {
      console.error("Error in getOtherCostReport:", error);
      return res.status(500).json({
        success: false,
        error: true,
        message: "Database error while fetching project other cost report.",
      });
    }
  },

  
  getClientWiseReport: async (req, res) => {
    const { client_id, company_id } = req.body;

    if (!client_id || !company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Missing required parameters: client_id or company_id",
      });
    }

    try {
      const report =
        await projectReportModel.getProjectClientWiseReport(
          client_id,
          company_id
        );

      if (!report || report.length === 0) {
        return res.status(404).json({
          success: false,
          error: true,
          message: "No active projects found for this client.",
          data:[],
        });
      }

      return res.status(200).json({
        success: true,
        error: false,
        messge: "Project details fetched successfully.",
        data: report,
      });
    } catch (error) {
      console.error("Error in getOtherCostReport:", error);
      return res.status(500).json({
        success: false,
        error: true,
        message: "Database error while fetching project report.",
      });
    }
  },

};
