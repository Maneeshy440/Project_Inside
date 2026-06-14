const express = require("express");

const router = express.Router();
const { getProfitLossReport,getOtherCostReport,getClientWiseReport } = require("../controllers/report_controller");
const {verifyJwt} = require('../middleware/jwtAuth');


router.post("/ByProjectId",verifyJwt, getProfitLossReport);
router.post("/ByOtherCost",verifyJwt, getOtherCostReport);
router.post("/ByClientId",verifyJwt, getClientWiseReport);

module.exports = router;