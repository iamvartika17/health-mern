const router = require("express").Router();
const { protect } = require("../middleware/auth");
const reviewController = require("../controllers/reviewController");

// add review to camp
router.post("/camps/:campId/reviews", protect, reviewController.addReview);

// delete review
router.delete("/reviews/:reviewId", protect, reviewController.deleteReview);

module.exports = router;
