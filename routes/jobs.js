const express = require("express");
const { protect, authorizeRoles } = require("../middlewares/auth");
const { createJob, getJobs, updateJob, deleteJob } = require("../controllers/jobController");
const router = express.Router();

router.post("/", protect, authorizeRoles("recruiter", "admin"), createJob);
router.get("/", getJobs);
router.put("/:id", protect, authorizeRoles("recruiter", "admin"), updateJob);
router.delete("/:id", protect, authorizeRoles("recruiter", "admin"), deleteJob);

module.exports = router;