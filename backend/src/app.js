const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const campRoutes = require("./routes/campRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// security
app.use(helmet());
// app.use(mongoSanitize());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// allow frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// test route
app.get("/", (req, res) => {
  res.send("HealthCamp API running");
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/camps", campRoutes);
app.use("/api", reviewRoutes);

module.exports = app;
