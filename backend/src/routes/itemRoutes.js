
const express = require("express");
const router = express.Router();

const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

const {
  requireAuth,
  requireAdmin,
} = require("../middleware/authMiddleware");

// Public routes: students can browse found items.
router.get("/", getItems);
router.get("/:id", getItemById);

// Protected routes: only authenticated admins can modify items.
router.post("/", requireAuth, requireAdmin, createItem);
router.put("/:id", requireAuth, requireAdmin, updateItem);
router.delete("/:id", requireAuth, requireAdmin, deleteItem);

module.exports = router;
