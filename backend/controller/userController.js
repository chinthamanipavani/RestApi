const User = require("../model/userModel");
const bcrypt = require("bcrypt");

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    console.log("controller error", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Register user
const createUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, address } = req.body;
    const userexist = await User.findOne({ email });
    if (userexist) {
      return res.status(400).send("user already exist");
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userData = new User({
      name,
      email,
      password: hashedPassword,
      address,
    });
    await userData.save();
    res.status(200).json({ message: "Saved successfully", user: userData });
  } catch (err) {
    console.log("controller error", err);
    res.status(500).send("internal server error");
  }
};

// Login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    console.log("controller error", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser._id.toString() !== req.params.id) {
      return res.status(409).json({ message: "Email is already in use by another user" });
    }

    if (password && confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ message: "Password and Confirm Password do not match" });
    }

    const updateData = { ...req.body };

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
      delete updateData.confirmPassword;
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully", updatedUser });
  } catch (err) {
    console.log("controller error", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    if (!deleteUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully", deleteUser });
  } catch (err) {
    console.log("controller error", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { getUsers, createUser, updateUser, deleteUser, loginUser };
