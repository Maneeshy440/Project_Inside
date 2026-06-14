const clientModel = require("../models/get_client_master");

// ✅ Get Client Details
const getClientDetails = async (req, res) => {
  let client_id = req.params.client_id;
  let company_id = req.user.companyId;

  if (isNaN(client_id) || client_id < 0) {
    return res
      .status(400)
      .json({ error: "Invalid Client ID, must be a non-negative integer" });
  }

  try {
    const result = await clientModel.getClientDetailsFromDB(
      client_id,
      company_id
    );

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No client found for the given client_id",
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
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ Get Client POC Details
const getClientPOCDetails = async (req, res) => {
  let client_id = req.params.client_id;
  let company_id = req.user.companyId;

  try {
    const result = await clientModel.getClientPOCFromDB(company_id, client_id);

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No client POC found for the given company_id",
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
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ Add or Update Client Details
const alterClientDetails = async (req, res) => {
  try {
    const userId = req.user?.userId || 1;
    const { client_name, client_email, client_contact } = req.body;

    // ✅ Validate required fields
    if (!client_name || client_name.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client name cannot be empty!",
      });
    }

    // if (!client_contact_name || client_contact_name.trim() === "") {
    //   return res.status(400).json({
    //     success: false,
    //     error: true,
    //     message: "Client point of contact name cannot be empty!",
    //   });
    // }

    if (!client_email || client_email.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client email cannot be empty!",
      });
    }

    if (!client_contact || client_contact.trim() === "") {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client contact number cannot be empty!",
      });
    }

    const result = await clientModel.alterClientDetails(req.body, userId);

    res.status(200).json({
      success: true,
      error: false,
      message: result.message,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: true, message: err.message });
  }
};

// ✅ Delete Client
const deleteClient = async (req, res) => {
  try {
    const { client_id, company_id } = req.body;

    if (!client_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client ID is required!",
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
    const result = await clientModel.deleteClient(
      client_id,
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

// ✅ Add or Update Client POC
const alterClientPoc = async (req, res) => {
  try {
    const {
      client_poc_id,
      company_id,
      client_id,
      client_poc_name,
      client_poc_email,
      client_poc_contact_number,
    } = req.body;

    const userId = req.user?.user_id || 1; // Assuming middleware sets req.user

    // ✅ Validate Required Fields
    if (!company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Company ID is required.",
      });
    }
    if (!client_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client ID is required.",
      });
    }
    if (!client_poc_name) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client POC name is required.",
      });
    }
    if (!client_poc_email) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client POC email is required.",
      });
    }
    if (!client_poc_contact_number) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client POC contact number is required.",
      });
    }

    const payload = {
      client_poc_id,
      company_id,
      client_id,
      client_poc_name,
      client_poc_email,
      client_poc_contact_number,
    };

    const rawResult = await clientModel.alterClientPoc(payload, userId);
    console.log("SP Raw Result >>>", rawResult);

    const message = rawResult?.message || "";
    const isError = message.startsWith("Email");

    return res.status(isError ? 400 : 200).json({
      success: !isError,
      error: isError,
      message,
    });


  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      error: true,
      message: "Internal Server Error",
    });
  }
};


// ✅ Delete Client POC
const deleteClientPoc = async (req, res) => {
  try {
    const { client_poc_id, company_id } = req.body;

    if (!client_poc_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Client POC ID is required.",
      });
    }

    if (!company_id) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Company ID is required.",
      });
    }

    const deleted_by = req.user?.userId || 1;
    const result = await clientModel.deleteClientPoc(
      client_poc_id,
      company_id,
      deleted_by
    );

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      error: true,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getClientDetails,
  getClientPOCDetails,
  alterClientDetails,
  deleteClient,
  alterClientPoc,
  deleteClientPoc,
};
