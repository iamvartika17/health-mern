const Camp = require("../models/Camp");
const geocodeAddress = require("../utils/geocode");

exports.createCamp = async (req, res) => {
  try {
    const {
      title,
      description,
      address,
      campType,
      date,
      time,
      fee,
      organizerPhone,
    } = req.body;

    if (!address) {
      return res.status(400).json({ message: "Address is required" });
    }

    const geoData = await geocodeAddress(address);

    const camp = new Camp({
      title,
      description,
      address: geoData.placeName,
      campType,
      date,
      time,
      fee,
      organizerPhone,
      location: {
        type: "Point",
        coordinates: geoData.coordinates, 
      },
      author: req.user._id,
    });

    await camp.save();
    res.status(201).json({ message: "Camp created", camp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllCamps = async (req, res) => {
  try {
    const { search, campType } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { address: { $regex: search, $options: "i" } },
      ];
    }

    if (campType && campType !== "all") {
      query.campType = campType;
    }

    const camps = await Camp.find(query)
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.json({ camps });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCampById = async (req, res) => {
  try {
    const camp = await Camp.findById(req.params.id)
      .populate("author", "username email")
      .populate({
        path: "reviews",
        populate: { path: "author", select: "username email" },
      });

    if (!camp) return res.status(404).json({ message: "Camp not found" });

    res.json({ camp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCamp = async (req, res) => {
  try {
    const camp = await Camp.findById(req.params.id);

    if (!camp) return res.status(404).json({ message: "Camp not found" });

    if (camp.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const updatedCamp = await Camp.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ message: "Camp updated", camp: updatedCamp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCamp = async (req, res) => {
  try {
    const camp = await Camp.findById(req.params.id);

    if (!camp) return res.status(404).json({ message: "Camp not found" });

    if (camp.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await camp.deleteOne();
    res.json({ message: "Camp deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getNearbyCamps = async (req, res) => {
  try {
    const { lat, lng, distance } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: "lat and lng are required" });
    }

    const maxDistance = (Number(distance) || 10) * 1000;

    const camps = await Camp.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(lng), Number(lat)],
          },
          $maxDistance: maxDistance,
        },
      },
    }).populate("author", "username email");

    res.json({ camps, count: camps.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};