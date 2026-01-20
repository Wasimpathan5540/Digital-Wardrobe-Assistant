const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  addItem,
  getItems,
  updateItem,
  deleteItem,
  filterItems,
  suggestOutfit,
  dashboardStats,
} = require("../controllers/wardrobeController");

const router = express.Router();

router.use(protect); // protect all routes below

router.post("/", addItem);
router.get("/", getItems);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);
router.get("/filter", filterItems);
router.get("/suggest", suggestOutfit);
router.get("/dashboard", dashboardStats);




module.exports = router;
