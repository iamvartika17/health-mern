require("dotenv").config();
const mongoose = require("mongoose");

const Camp = require("../models/Camp");
const User = require("../models/User");

const campsData = [
  {
    title: "Free Eye Checkup Camp",
    description: "Free vision testing + free spectacles for eligible patients.",
    address: "Sector 18, Noida",
    campType: "eye",
    date: new Date("2026-02-12"),
    time: "10AM - 4PM",
    fee: 0,
    organizerPhone: "9876543210",
    location: { type: "Point", coordinates: [77.3220, 28.5700] }, // [lng, lat]
  },
  {
    title: "Blood Donation Camp",
    description: "Donate blood, save lives. Refreshments provided.",
    address: "IIT Kanpur, Kanpur",
    campType: "blood",
    date: new Date("2026-01-25"),
    time: "9AM - 2PM",
    fee: 0,
    organizerPhone: "9911223344",
    location: { type: "Point", coordinates: [80.2329, 26.5123] },
  },
  {
    title: "Dental Care Camp",
    description: "Free dental checkup, cleaning and consultation.",
    address: "Hazratganj, Lucknow",
    campType: "dental",
    date: new Date("2026-03-05"),
    time: "11AM - 3PM",
    fee: 100,
    organizerPhone: "9988776655",
    location: { type: "Point", coordinates: [80.9462, 26.8505] },
  },
  {
    title: "Vaccination Drive",
    description: "Free vaccination and health awareness program.",
    address: "Connaught Place, New Delhi",
    campType: "vaccination",
    date: new Date("2026-02-20"),
    time: "10AM - 5PM",
    fee: 0,
    organizerPhone: "8899001122",
    location: { type: "Point", coordinates: [77.2167, 28.6315] },
  },
  {
    title: "Skin & Allergy Camp",
    description: "Free skin consultation and allergy diagnosis.",
    address: "Andheri West, Mumbai",
    campType: "skin",
    date: new Date("2026-04-02"),
    time: "10AM - 1PM",
    fee: 200,
    organizerPhone: "7777888899",
    location: { type: "Point", coordinates: [72.8337, 19.1136] },
  },
  {
    title: "General Health Checkup Camp",
    description: "BP, sugar, BMI, ECG test with doctor consultation.",
    address: "Banjara Hills, Hyderabad",
    campType: "general",
    date: new Date("2026-03-15"),
    time: "9AM - 2PM",
    fee: 50,
    organizerPhone: "9123456780",
    location: { type: "Point", coordinates: [78.4483, 17.4156] },
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");
    const user = await User.findOne();
    if (!user) {
      console.log(" No user found. Please register a user first.");
      process.exit(0);
    }

    // delete old camps
    await Camp.deleteMany({});
    console.log(" Old camps removed");

    // add author to each camp
    const campsWithAuthor = campsData.map((camp) => ({
      ...camp,
      author: user._id,
    }));

    const inserted = await Camp.insertMany(campsWithAuthor);
    console.log(` Seeded ${inserted.length} camps successfully`);

    process.exit(0);
  } catch (err) {
    console.log(" Seeding failed:", err.message);
    process.exit(1);
  }
}

seed();
