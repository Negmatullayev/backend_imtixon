const { Schema, model } = require("mongoose");

const houseSchema = new Schema({
  region: { type: String, required: true },
  city: { type: String, required: true },
  houseMembers: { type: Number, required: true },
  street: { type: String, required: true },
  location: { type: String, required: true },
});

const House = model("House", houseSchema);

module.exports = { House };
