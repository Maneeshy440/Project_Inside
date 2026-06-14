const db = require("../../config/db.config");


exports.getProjectProfitLossReport = (project_id, company_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL USP_PROJECT_PROFIT_LOSE_REPORTS(?, ?)",
      [project_id, company_id],
      (err, results) => {
        if (err) return reject(err);

        // Stored procedure results come in results[0]
        resolve(results[0] || []);
      }
    );
  });
};

exports.getProjectOtherCostReport = (project_id, company_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL USP_PROJECT_OTHER_COST_REPORTS(?, ?)",
      [project_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0] || []);
      }
    );
  });
};

exports.getProjectClientWiseReport = (client_id, company_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL USP_GET_CLIENT_PROJECT_DETAILS_REPORTS(?, ?)",
      [client_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0] || []);
      }
    );
  });
};
