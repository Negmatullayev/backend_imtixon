const Joi = require("joi");

const registerStageValidationSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(100),
});
const updateStageValidationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
});

module.exports = { registerStageValidationSchema, updateStageValidationSchema };
