const Joi = require("joi");

const productValidationSchema = Joi.object({
  name: Joi.string().trim().required(),
  price: Joi.number().required(),
  description: Joi.string().trim().required(),
});

const UpdateProductValidationSchema = Joi.object({
  name: Joi.string().trim().optional(),
  price: Joi.number().optional(),
  description: Joi.string().trim().optional(),
});

module.exports = {
  productValidationSchema,
  UpdateProductValidationSchema,
};
