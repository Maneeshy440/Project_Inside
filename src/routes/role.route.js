const express = require("express");

const router = express.Router();
const { getRoleDetails,alterRoleDetails,deleteRole } = require("../controllers/roleDetailsController");
const {verifyJwt} = require('../middleware/jwtAuth');


router.get("/get",verifyJwt, getRoleDetails);

router.post("/add_update", verifyJwt, alterRoleDetails);
 
router.delete("/delete", verifyJwt, deleteRole);

module.exports = router;