const Joi = require("joi");

const carValidationSchema = Joi.object({
  title: Joi.string().trim().required(),
  model: Joi.string().trim().required(),
  description: Joi.string().trim().allow(""),
  color: Joi.string().trim().required(),
  horsePower: Joi.number().required(),
  carType: Joi.string().trim().required(),
  charning: Joi.string().trim().allow(""),
  weight: Joi.string().trim().required(),
  gasoline: Joi.string().trim().required(),
  yearMachine: Joi.string().trim().required(),
  price: Joi.number().required(),
});

const UpdateCarValidationSchema = Joi.object({
  title: Joi.string().trim().optional(),
  model: Joi.string().trim().optional(),
  description: Joi.string().trim().allow("").optional(),
  color: Joi.string().trim().optional(),
  horsePower: Joi.number().optional(),
  carType: Joi.string().trim().optional(),
  charning: Joi.string().trim().allow("").optional(),
  weight: Joi.string().trim().optional(),
  gasoline: Joi.string().trim().optional(),
  yearMachine: Joi.string().trim().optional(),
  price: Joi.number().optional(),
});

module.exports = {
  carValidationSchema,
  UpdateCarValidationSchema,
};