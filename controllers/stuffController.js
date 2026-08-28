const { Stuff } = require("../models/StuffSchema");
const bcrypt = require("bcrypt");

const postRegister = async (req, res) => {
  try {
    const { first_name, last_name, phone_number, login, parol, is_active } =
      req.body;
    if (await Stuff.findOne({ login }))
      return res
        .status(400)
        .json({ success: false, message: "Login already exists" });
    const stuff = await Stuff.create({
      first_name,
      last_name,
      phone_number,
      login,
      parol: await bcrypt.hash(parol, 10),
      is_active,
    });
    res
      .status(201)
      .json({
        success: true,
        message: "Stuff registered successfully",
        innerData: stuff,
      });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const postLogin = async (req, res) => {
  try {
    const { login, parol } = req.body;
    const stuff = await Stuff.findOne({ login });
    if (!stuff)
      return res
        .status(401)
        .json({ success: false, message: "Login is invalid" });
    if (!stuff.is_active)
      return res
        .status(403)
        .json({ success: false, message: "User is inactive" });
    if (!(await bcrypt.compare(parol, stuff.parol)))
      return res
        .status(401)
        .json({ success: false, message: "Login or password is invalid" });
    res.json({ success: true, message: "Login successful", innerData: stuff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getStuffs = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "All stuffs",
      innerData: await Stuff.find({}),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getStuffById = async (req, res) => {
  try {
    const stuff = await Stuff.findById(req.params.id);
    if (!stuff)
      return res
        .status(404)
        .json({ success: false, message: "Stuff not found" });
    res.json({ success: true, innerData: stuff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateStuff = async (req, res) => {
  try {
    const { parol, ...updateData } = req.body;
    if (parol) updateData.parol = await bcrypt.hash(parol, 10);
    const stuff = await Stuff.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!stuff)
      return res
        .status(404)
        .json({ success: false, message: "Stuff not found" });
    res.json({
      success: true,
      message: "Stuff updated successfully",
      innerData: stuff,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteStuff = async (req, res) => {
  try {
    const stuff = await Stuff.findByIdAndDelete(req.params.id);
    if (!stuff)
      return res
        .status(404)
        .json({ success: false, message: "Stuff not found" });
    res.json({
      success: true,
      message: "Stuff deleted successfully",
      innerData: stuff,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const searchStuff = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query)
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    const stuffs = await Stuff.find({
      $or: ["first_name", "last_name", "login", "phone_number"].map(
        (field) => ({ [field]: { $regex: query, $options: "i" } }),
      ),
    });
    res.json({ success: true, innerData: stuffs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  postRegister,
  postLogin,
  getStuffs,
  getStuffById,
  updateStuff,
  deleteStuff,
  searchStuff,
};
