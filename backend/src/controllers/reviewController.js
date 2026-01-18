const Camp = require("../models/Camp");
const Review = require("../models/Review");

exports.addReview = async (req, res) => {
  try {
    const { rating, text } = req.body;
    const { campId } = req.params;

    if (!rating || !text)
      return res.status(400).json({ message: "rating and text are required" });

    const camp = await Camp.findById(campId);
    if (!camp) return res.status(404).json({ message: "Camp not found" });

    const review = await Review.create({
      rating,
      text,
      author: req.user._id,
      camp: camp._id,
    });

    camp.reviews.push(review._id);
    await camp.save();

    res.status(201).json({ message: "Review added", review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Review
exports.deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);
    if (!review) return res.status(404).json({ message: "Review not found" });

    // only author can delete
    if (review.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    // remove review from camp
    await Camp.findByIdAndUpdate(review.camp, {
      $pull: { reviews: review._id },
    });

    await review.deleteOne();

    res.json({ message: " Review deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
