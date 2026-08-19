const { House } = require("../models/HouseSchema");
const { houseValidationSchema } = require("../validation/houseValidation");

// CREATE
const postHouse = async (req, res) => {
  try {
    const { error } = houseValidationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const newHouse = await House.create(req.body);

    res.status(201).json({
      message: "House created successfully",
      data: newHouse,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL
const getHouse = async (req, res) => {
  try {
    const houses = await House.find();

    res.status(200).json({
      data: houses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
const getHouseById = async (req, res) => {
  try {
    const house = await House.findById(req.params.id);

    if (!house) {
      return res.status(404).json({
        message: "House not found",
      });
    }

    res.status(200).json({
      data: house,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE
const updateHouse = async (req, res) => {
  try {
    const { error } = houseValidationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const house = await House.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!house) {
      return res.status(404).json({
        message: "House not found",
      });
    }

    res.status(200).json({
      message: "House updated successfully",
      data: house,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
const deleteHouse = async (req, res) => {
  try {
    const house = await House.findByIdAndDelete(req.params.id);

    if (!house) {
      return res.status(404).json({
        message: "House not found",
      });
    }

    res.status(200).json({
      message: "House deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// SEARCH
const searchHouse = async (req, res) => {
  try {
    const { city, region } = req.query;

    const searchQuery = {};

    if (city) {
      searchQuery.city = {
        $regex: city,
        $options: "i",
      };
    }

    if (region) {
      searchQuery.region = {
        $regex: region,
        $options: "i",
      };
    }

    const houses = await House.find(searchQuery);

    if (houses.length === 0) {
      return res.status(404).json({
        message: "Uy topilmadi",
        data: [],
      });
    }

    res.status(200).json({
      message: "Qidiruv natijalari",
      count: houses.length,
      data: houses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  postHouse,
  getHouse,
  getHouseById,
  updateHouse,
  deleteHouse,
  searchHouse,
};