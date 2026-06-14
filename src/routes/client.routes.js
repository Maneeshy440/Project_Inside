const express = require("express");

const router = express.Router();
const {
  getClientDetails,
  getClientPOCDetails,
  alterClientDetails,
  deleteClient,
  alterClientPoc,
  deleteClientPoc,
} = require("../controllers/clientDetailsController");
const { verifyJwt } = require("../middleware/jwtAuth");

router.get("/poc/:client_id", verifyJwt, getClientPOCDetails);

router.post("/poc/add_update", verifyJwt, alterClientPoc);

router.delete("/poc/delete", verifyJwt, deleteClientPoc);

router.get("/:client_id", verifyJwt, getClientDetails);

router.post("/add_update", verifyJwt, alterClientDetails);

router.delete("/delete", verifyJwt, deleteClient);

module.exports = router;
