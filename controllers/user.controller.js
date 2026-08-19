const { User } = require("../models/UserSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const postRegister = async (req, res) => {
  try {
    const {
      username,
      password,
      firstname,
      lastname,
      birthday,
      gender,
      address,
      phone,
      car_id,
      edu_id,
      house_id,
    } = req.body;

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      password: hashedPassword,
      firstname,
      lastname,
      birthday,
      gender,
      address,
      phone,
      car_id,
      edu_id,
      house_id,
    });

    return res.status(201).json({
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Username is invalid",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Username or password is invalid",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Login successful",

    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// UpdateUser
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      username,
      password,
      firstname,
      lastname,
      birthday,
      gender,
      address,
      phone,
      car_id,
      edu_id,
      house_id,
    } = req.body;

    const updateData = {
      username,
      firstname,
      lastname,
      birthday,
      gender,
      address,
      phone,
      car_id,
      edu_id,
      house_id,
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ---------------------serach user -------------
const searchUser = async (req, res) => {
  try {
    const { username } = req.query;

    const query = username;

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid search query",
      });
    }

    const result = await User.find({
      $or: [
        { username: { $regex: query, $options: "i" } },
        { firstname: { $regex: query, $options: "i" } },
        { lastname: { $regex: query, $options: "i" } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday foydalanuvchi topilmadi",
      });
    }

    res.json({
      success: true,
      innerData: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ------------------ getUsers-----------------
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});

    res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati olingan.",
      innerData: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Foydalanuvchilarni olishda xato yuz berdi.",
    });
  }
};
// ------------------ getUserById-----------------
const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).populate("car_id");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.json({
      success: true,
      message: "User found",
      innerData: user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ------------------ deleteUser-----------------
const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
      innerData: deletedUser,
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = {
  postRegister,
  postLogin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUser,
};
