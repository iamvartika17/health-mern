const mongoose = require("mongoose");

const campSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    campType: {
      type: String,
      enum: ["eye", "dental", "blood", "general", "skin", "vaccination"],
      default: "general",
    },

    date: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    fee: {
      type: Number,
      default: 0,
    },

    organizerPhone: {
      type: String,
      required: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
        default: "Point",
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
      },
    },

    reviews: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review",
  },
],

images: [
  {
    url: String,
    filename: String,
  },
],
author: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},


    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

campSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Camp", campSchema);
