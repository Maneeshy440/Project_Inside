const express = require("express");
 
const router = express.Router();
const {
  getResourceDetails,
  alterResourceDetails,
  deleteResource,
} = require("../controllers/resourcesDetailsController");
const { verifyJwt } = require("../middleware/jwtAuth");
 
router.get("/:resource_id", verifyJwt, getResourceDetails);
 
router.post("/add_update", verifyJwt, alterResourceDetails);
 
router.delete("/delete", verifyJwt, deleteResource);
 
module.exports = router;
 