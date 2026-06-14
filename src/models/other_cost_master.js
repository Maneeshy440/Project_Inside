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

// ✅ Get Other Cost Details
async function getOtherCostDetailsFromDB(ocm_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL hsp_get_other_cost_master(?, ?)",
      [ocm_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
}

// ✅ Add or Update Other Cost
const alterOtherCostDetails = async (payload, userId) => {
  const { ocm_id, company_id, cost_type, amount, remark, date_details } =
    payload;

  try {
    const result = await callSP(
      "CALL hsp_alter_other_cost_master(?,?,?,?,?,?,?,?)",
      [
        ocm_id,
        company_id,
        cost_type,
        amount,
        remark,
        date_details || null,
        userId,
        userId,
      ]
    );

    return {
      success: true,
      error: false,
      message:
        result?.[0]?.[0]?.message ||
        (ocm_id === 0
          ? "Other Cost added successfully!"
          : "Other Cost updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Other Cost
const deleteOtherCost = async (ocm_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_other_cost_master(?,?,?)", [
      ocm_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result?.[0]?.[0]?.message || "Other Cost deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Add or Update Payment Mode
const alterPaymentMode = async (payload, userId) => {
  const { payment_mode_id, company_id, payment_mode_name } = payload;

  try {
    const result = await callSP("CALL hsp_alter_paymode_master(?,?,?,?,?)", [
      payment_mode_id,
      company_id,
      payment_mode_name,
      userId,
      userId,
    ]);

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.status_message ||
        (payment_mode_id === 0
          ? "Payment Mode added successfully!"
          : "Payment Mode updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Payment Mode
const deletePaymentMode = async (payment_mode_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_payment_mode_master(?,?,?)", [
      payment_mode_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message:
        result?.[0]?.[0]?.message || "Payment Mode deleted successfully!",
    };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getOtherCostDetailsFromDB,
  alterOtherCostDetails,
  deleteOtherCost,
  alterPaymentMode,
  deletePaymentMode,
};