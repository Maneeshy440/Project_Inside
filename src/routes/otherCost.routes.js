const express = require("express");
const router = express.Router();
const { getOtherCostDetails,alterOtherCostDetails,deleteOtherCost,alterPaymentMode,deletePaymentMode } = require("../controllers/otherCostController");
const {verifyJwt} = require('../middleware/jwtAuth');

router.get("/:ocm_id",verifyJwt, getOtherCostDetails);

router.post("/add_update", verifyJwt, alterOtherCostDetails);
 
router.delete("/delete", verifyJwt, deleteOtherCost);

router.post("/paymentMode/add_update", verifyJwt, alterPaymentMode);

router.delete("/paymentMode/delete", verifyJwt, deletePaymentMode);

module.exports = router;
