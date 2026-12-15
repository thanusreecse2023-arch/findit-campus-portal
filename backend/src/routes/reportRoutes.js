const express = require("express");
const router = express.Router();

const {
  getReports,
  getPublicReports,
  createReport,
  updateReport,
  deleteReport,
} = require("../controllers/reportController");

const {
  requireAuth,
  requireAdmin,
} = require("../middleware/authMiddleware");

// Public page: approved lost reports only
router.get("/public", getPublicReports);

// Admin: view all reports
router.get("/", requireAuth, requireAdmin, getReports);

// Students: submit a lost report
router.post("/", createReport);

// Admin: update or delete reports
router.put("/:id", requireAuth, requireAdmin, updateReport);
router.delete("/:id", requireAuth, requireAdmin, deleteReport);

module.exports = router;