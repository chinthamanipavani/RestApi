const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const route = require("./routes/userRouters");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGOURI = process.env.MONGO_URI;

// Middleware to parse JSON
app.use(cors());
app.use(express.json());

// Register routes BEFORE starting server
app.use("/user", route);
// app.use("/api/create",create)

// Connect to MongoDB and then start server
mongoose.connect(MONGOURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB connected successfully");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
.catch((err) => {
  console.log("MongoDB connection failed", err);
});
