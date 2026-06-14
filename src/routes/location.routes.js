const express = require("express");
 
const router = express.Router();
const {
  getLocationDetails,
  alterLocationDetails,
  deleteLocation,
} = require("../controllers/locationDetailsController");
const { verifyJwt } = require("../middleware/jwtAuth");
 
router.get("/:location_id", verifyJwt, getLocationDetails);
 
router.post("/add_update", verifyJwt, alterLocationDetails);
 
router.delete("/delete", verifyJwt, deleteLocation);
 
module.exports = router;
 
 