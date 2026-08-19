const Joi = require("joi");

const houseValidationSchema = Joi.object({
  region: Joi.string().trim().required(),
  city: Joi.string().trim().required(),
  houseMembers: Joi.number().required(),
  street: Joi.string().trim().required(),
  location: Joi.string().trim().required(),
});

const UpdateHouseValidationSchema = Joi.object({
  region: Joi.string().trim().optional(),
  city: Joi.string().trim().optional(),
  houseMembers: Joi.number().optional(),
  street: Joi.string().trim().optional(),
  location: Joi.string().trim().optional(),
});

module.exports = {
  houseValidationSchema,
  UpdateHouseValidationSchema,
};
