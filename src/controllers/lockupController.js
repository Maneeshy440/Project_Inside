const { 
  addSystemConfigaration: addSystemConfigarationModel,
  getPaymentModeModel
} = require("../models/lockupModel");

// ---------------- System Configuration Controller ----------------
const addSystemConfigaration = async (req, res) => {
  const lookup = {
    PARENT_CODE: req.body.PARENT_CODE,
    TYPE: req.body.TYPE,
  };

  if (!lookup.PARENT_CODE || lookup.TYPE === undefined || lookup.TYPE === null) {
    return res.status(400).json({
      success: false,
      message: "PARENT_CODE and TYPE are required query parameters.",
    });
  }

  try {
    const result = await addSystemConfigarationModel(lookup);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: true,
        message: "Error fetching lookup data",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      message: "successfully fetching lookup data",
      data: result.data,
    });
  } catch (error) {
    console.error("Error in addSystemConfigaration:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: "Internal server error. Please try again later.",
    });
  }
};

// ---------------- Payment Mode Controller ----------------
const getPaymentMode = async (req, res) => {
  let company_id = req.user.companyId; 
  console.log("company_id",company_id);
  

  try {
    const result = await getPaymentModeModel(company_id);
 console.log("ff",result);
 
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: true,
        message: "Error fetching payment modes",
      });
    }

    return res.status(200).json({
      success: true,
      error: false,
      message: "successfully fetching payment modes",
      data: result.data,
    });
  } catch (error) {
    console.error("Error in getPaymentMode:", error);
    return res.status(500).json({
      success: false,
      error: true,
      message: "Internal server error. Please try again later.",
    });
  }
};

module.exports = { addSystemConfigaration, getPaymentMode };
