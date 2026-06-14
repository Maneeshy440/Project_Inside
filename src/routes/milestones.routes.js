const express = require("express");
const router = express.Router();
const { getMilestones,alterMilestoneDetails,deleteMilestone } = require("../controllers/milestones_controller");
const {verifyJwt} = require('../middleware/jwtAuth');

router.get("/:milestone_id",verifyJwt, getMilestones);

router.post("/add_update", verifyJwt, alterMilestoneDetails);
 
router.delete("/delete", verifyJwt, deleteMilestone);

module.exports = router;
