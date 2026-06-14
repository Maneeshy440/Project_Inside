const db = require("../../config/db.config");

function addSystemConfigaration(lookupdata) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL ITASSET_FETCH_LOOKUP_MASTER_DATA(?, ?)",
      [lookupdata.PARENT_CODE, lookupdata.TYPE],
      (err, results) => {
        if (err) return reject(err);
        resolve({ success: true, data: results[0] });
      }
    );
  });
}

function getPaymentModeModel(company_id) {
  return new Promise((resolve, reject) => {
    db.query("CALL USP_GET_PAYMENT_MODES(?)", [company_id], (err, results) => {
      if (err) return reject(err);
      resolve({ success: true, data: results[0] });
    });
  });
}

module.exports = {
  addSystemConfigaration,
  getPaymentModeModel
};
