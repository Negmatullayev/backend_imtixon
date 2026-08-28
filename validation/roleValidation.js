const Joi = require("joi");

const registerRoleValidationSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(50),
});
const updateRoleValidationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50),
});

module.exports = { registerRoleValidationSchema, updateRoleValidationSchema };
