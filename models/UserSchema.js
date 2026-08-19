const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  birthday: { type: Date },
  gender: { type: String, enum: ["male", "female"] },
  address: { type: String },
  phone: { type: String },
  car_id: { type: Schema.Types.ObjectId, ref: "Car" },
});

const User = model("User", userSchema);

module.exports = { User };
