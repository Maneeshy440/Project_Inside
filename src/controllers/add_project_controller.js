const projectModel = require("../models/add_project_model");

exports.createProject = async (req, res) => {
  try {
    const created_by = req.user?.id || 1; // JWT se user id lo
    const result = await projectModel.addProject(req.body, created_by);
    res.status(201).json({
      success: true,
      message: "Project created successfully!",
      data: result,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    // company_id query param se ya body se le lo
    const { company_id } = req.query;  // /projects?company_id=1

    if (!company_id) {
      return res.status(400).json({ success: false, message: "company_id is required" });
    }

    const data = await projectModel.getAllProjects(company_id);

    res.json({
      success: true,
      message: "Projects fetched successfully!",
      data
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deactivateProject = async (req, res) => {
  try {
    const { project_id, company_id } = req.body;

    if (!project_id || !company_id) {
      return res.status(400).json({
        success: false,
        message: "company_id and project_id are required!",
      });
    }

    const result = await projectModel.deactivateProject(project_id, company_id);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong!",
      error: error.message,
    });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const updated_by = req.user?.userId || 1;
    const result = await projectModel.editProject(req.body, updated_by);

    res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



