const Joi = require("joi");

const registerLidStatusValidationSchema = Joi.object({
  status: Joi.string().required().trim().min(2).max(100),
});
const updateLidStatusValidationSchema = Joi.object({
  status: Joi.string().trim().min(2).max(100),
});

module.exports = {
  registerLidStatusValidationSchema,
  updateLidStatusValidationSchema,
};
