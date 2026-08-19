const { Car } = require("../models/CarSchema");
const { carValidationSchema } = require("../validation/carValitadion");

// CREATE
const postCar = async (req, res) => {
  try {
    const { error } = carValidationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const newCar = await Car.create(req.body);

    res.status(201).json({
      message: "Car created successfully",
      data: newCar,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL
const getCar = async (req, res) => {
  try {
    const cars = await Car.find();

    res.status(200).json({
      data: cars,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json({
      data: car,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE
const updateCar = async (req, res) => {
  try {
    const { error } = carValidationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updatedCar) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json({
      message: "Car updated successfully",
      data: updatedCar,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
const deleteCar = async (req, res) => {
  try {
    const deletedCar = await Car.findByIdAndDelete(req.params.id);

    if (!deletedCar) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json({
      message: "Car deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// SEARCH
const searchCar = async (req, res) => {
  try {
    const { search } = req.query;

    const cars = await Car.find({
      $or: [
        { title: { $regex: search, $options: "i" } },
        { model: { $regex: search, $options: "i" } }
      ]
    });

    res.status(200).json({
      success: true,
      data: cars
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  postCar,
  getCar,
  getCarById,
  updateCar,
  deleteCar,
  searchCar,
};