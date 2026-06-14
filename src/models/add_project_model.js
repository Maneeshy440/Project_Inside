const db = require("../../config/db.config");

function callSP(query, params) {
  return new Promise((resolve, reject) => {
    db.query(query, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

exports.addProject = async (payload, created_by) => {
  const { company_id, project_name, project_owner, project_cost,project_start_date,project_end_date,status, client, teamMembers, milestones, otherCosts, payments } = payload;

  try {
    // Insert Project
    const projectResult = await callSP("CALL USP_PROJECT_ADD_TEST(?,?,?,?,?,?,?,?)",
      [company_id, project_name, project_owner, project_cost,project_start_date,project_end_date,status, created_by]);

    const project_id = projectResult[0][0].project_id;

    // // Insert Clients
    // if (client && client.length > 0) {
    //   for (const c of client) {
    //     await callSP("CALL USP_PROJECT_CLIENT_ADD_TEST(?,?,?,?,?)",
    //       [project_id, company_id, c.client_name, c.client_poc, created_by]);
    //   }
    // }

    // Insert Clients
    if (payload.client_id && payload.client_poc_id && payload.client_poc_id.length > 0) {
      for (const poc of payload.client_poc_id) {
        await callSP("CALL USP_PROJECT_CLIENT_ADD_TEST(?,?,?,?,?)",
          [project_id, company_id, payload.client_id, poc, created_by]);
      }
    }

    // Insert Team Members
    if (teamMembers && teamMembers.length > 0) {
      for (const t of teamMembers) {
        await callSP("CALL USP_PROJECT_TEAM_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, t.member_empid, t.role_id, t.start_date, t.end_date, t.remark, created_by]);
      }
    }

    // Insert Milestones
    if (milestones && milestones.length > 0) {
      for (const m of milestones) {
        await callSP("CALL USP_PROJECT_MILESTONE_ADD(?,?,?,?,?,?,?,?,?)",
          [project_id, company_id, m.project_type_id, m.payment_milestone_id, m.cost_type_id, m.percentage_value, m.amount_value, m.monthly_cost, created_by]);
      }
    }

    // Insert Other Costs
    if (otherCosts && otherCosts.length > 0) {
      for (const o of otherCosts) {
        await callSP("CALL USP_PROJECT_OTHER_COST_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, o.other_cost_type, o.amount, o.percentage, o.actual_amount, o.remark, created_by]);
      }
    }

    // Insert Payments
    if (payments && payments.length > 0) {
      for (const p of payments) {
        await callSP("CALL USP_PROJECT_PAYMENT_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, p.project_milestone_id, p.payment_mode_id, p.payment_amount, p.payment_date, p.remark, created_by]);
      }
    }

    return { success: true, project_id };

  } catch (err) {
    throw err;
  }
};

exports.getAllProjects = (company_id) => {
  return new Promise((resolve, reject) => {
    db.query("CALL USP_GET_ALL_PROJECTS_BY_COMPANY(?)", [company_id], (err, results) => {
      if (err) return reject(err);

      // results → multiple result sets
      const projects = results[0];
      const clients = results[1];
      const teamMembers = results[2];
      const milestones = results[3];
      const otherCosts = results[4];
      const payments = results[5];

      // Build nested JSON
      const data = projects.map(proj => {
        return {
          ...proj,
          clients: clients.filter(c => c.project_id === proj.project_id),
          teamMembers: teamMembers.filter(t => t.project_id === proj.project_id),
          milestones: milestones.filter(m => m.project_id === proj.project_id),
          otherCosts: otherCosts.filter(o => o.project_id === proj.project_id),
          payments: payments.filter(p => p.project_id === proj.project_id),
        };
      });

      resolve(data);
    });
  });
};

exports.deactivateProject = (project_id,company_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "CALL USP_UPDATE_PROJECT_STATUS(?, ?)",
      [project_id,company_id],
      (err, results) => {
        if (err) return reject(err);
        resolve({ success: true, message: results[0][0].message });
      }
    );
  });
};



exports.editProject = async (payload, updated_by) => {
  const { project_id, company_id, project_name, project_owner, project_cost,project_start_date,project_end_date,status, client, teamMembers, milestones, otherCosts, payments } = payload;

  try {
    // 1. Update main project
    await callSP("CALL USP_PROJECT_UPDATE_TEST(?,?,?,?,?,?,?,?,?)",
      [project_id, company_id, project_name, project_owner, project_cost,project_start_date,project_end_date,status, updated_by]);

    // 2. Reset old children
    await callSP("CALL USP_PROJECT_RESET_CHILDREN(?,?,?)", [project_id, company_id, updated_by]);

    // 3. Insert new Clients
    if (payload.client_id && payload.client_poc_id && payload.client_poc_id.length > 0) {
      for (const poc of payload.client_poc_id) {
        await callSP("CALL USP_PROJECT_CLIENT_ADD_TEST(?,?,?,?,?)",
          [project_id, company_id, payload.client_id, poc, updated_by]);
      }
    }

    // 4. Insert Team Members
    if (teamMembers && teamMembers.length > 0) {
      for (const t of teamMembers) {
        await callSP("CALL USP_PROJECT_TEAM_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, t.member_empid, t.role_id, t.start_date, t.end_date, t.remark, updated_by]);
      }
    }

    // 5. Insert Milestones
    if (milestones && milestones.length > 0) {
      for (const m of milestones) {
        await callSP("CALL USP_PROJECT_MILESTONE_ADD(?,?,?,?,?,?,?,?,?)",
          [project_id, company_id, m.project_type_id, m.payment_milestone_id, m.cost_type_id, m.percentage_value, m.amount_value, m.monthly_cost, updated_by]);
      }
    }

    // 6. Insert Other Costs
    if (otherCosts && otherCosts.length > 0) {
      for (const o of otherCosts) {
        await callSP("CALL USP_PROJECT_OTHER_COST_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, o.other_cost_type, o.amount, o.percentage, o.actual_amount, o.remark, updated_by]);
      }
    }

    // 7. Insert Payments
    if (payments && payments.length > 0) {
      for (const p of payments) {
        await callSP("CALL USP_PROJECT_PAYMENT_ADD(?,?,?,?,?,?,?,?)",
          [project_id, company_id, p.project_milestone_id, p.payment_mode_id, p.payment_amount, p.payment_date, p.remark, updated_by]);
      }
    }

    return { success: true, message: "Project updated successfully!", project_id };

  } catch (err) {
    throw err;
  }
};

