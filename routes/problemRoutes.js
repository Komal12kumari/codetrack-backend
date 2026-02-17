const express = require("express");
const router = express.Router();
const {
  createProblem,
  getProblems,
  updateProblem,
  deleteProblem
} = require("../controllers/problemController");

const { protect } = require("../middleware/authMiddleware");

// 🔐 Protect ALL problem routes
router.post("/", protect, createProblem);
router.get("/", protect, getProblems);   // 🔥 FIXED
router.put("/:id", protect, updateProblem);
router.delete("/:id", protect, deleteProblem);

module.exports = router;
