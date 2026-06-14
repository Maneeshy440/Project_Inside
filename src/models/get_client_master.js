const db = require("../../config/db.config");

// ✅ Common function to execute Stored Procedures
function callSP(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

// ✅ Get Client Details (Single or All)

async function getClientDetailsFromDB(client_id, company_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL hsp_get_client_details(?,?)",
      [client_id, company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
}

async function getClientPOCFromDB(company_id, client_id) {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL USP_GET_CLIENT_POC_BY_COMPANY(?,?)",
      [company_id, client_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]); // MySQL stored procedure ka pehla resultset
      }
    );
  });
}

// ✅ Add or Update Client Details
const alterClientDetails = async (payload, userId) => {
  const {
    client_id,
    company_id,
    client_name,
    client_email,
    client_contact,
    client_company_website,
    client_company_address,
    client_country_id,
    client_state_id,
    client_city_id,
    client_industry,
    client_status,
  } = payload;

  try {
    const result = await callSP(
      "CALL hsp_alter_client_details_master(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
        client_id,
        company_id,
        client_name,
        client_email,
        client_contact,
        client_company_website,
        client_company_address,
        client_country_id,
        client_state_id,
        client_city_id,
        client_industry,
        client_status,
        userId, // created_by
        userId, // updated_by
      ]
    );

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (client_id === 0
          ? "Client added successfully!"
          : "Client updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Client
const deleteClient = async (client_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_client_details_master(?,?,?)", [
      client_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message,
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Add or Update Client POC
const alterClientPoc = async (payload, userId) => {
  const {
    client_poc_id,
    company_id,
    client_id,
    client_poc_name,
    client_poc_email,
    client_poc_contact_number,
  } = payload;

  try {
    const result = await callSP(
      "CALL hsp_alter_client_poc(?, ?, ?, ?, ?, ?, ?, ?)",
      [
        client_poc_id,
        company_id,
        client_id,
        client_poc_name,
        client_poc_email,
        client_poc_contact_number,
        userId,
        userId,
      ]
    );

    return {
      success: true,
      error: false,
      message:
        result[0][0]?.message ||
        (client_poc_id === 0
          ? "Client POC added successfully!"
          : "Client POC updated successfully!"),
    };
  } catch (err) {
    throw err;
  }
};

// ✅ Delete Client POC
const deleteClientPoc = async (client_poc_id, company_id, deleted_by) => {
  try {
    const result = await callSP("CALL hsp_delete_client_poc(?, ?, ?)", [
      client_poc_id,
      company_id,
      deleted_by,
    ]);

    return {
      success: true,
      error: false,
      message: result[0][0]?.message,
    };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getClientDetailsFromDB,
  getClientPOCFromDB,
  alterClientDetails,
  deleteClient,
  alterClientPoc,
  deleteClientPoc,
};
