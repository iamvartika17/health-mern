const router = require("express").Router();
const campController = require("../controllers/campController");
const { protect } = require("../middleware/auth");

// Public
router.get("/", campController.getAllCamps);

router.get("/nearby", campController.getNearbyCamps);

router.get("/:id", campController.getCampById);

// Protected
router.post("/", protect, campController.createCamp);
router.delete("/:id", protect, campController.deleteCamp);
router.put("/:id", protect, campController.updateCamp);

router.put("/:id", protect, campController.updateCamp);

module.exports = router;
