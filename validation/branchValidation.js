const Joi = require("joi");
const phone = Joi.string().pattern(/^\+998\d{9}$/);

const registerBranchValidationSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(100),
  address: Joi.string().required().trim().min(5).max(255),
  call_number: phone.required(),
});
const updateBranchValidationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  address: Joi.string().trim().min(5).max(255),
  call_number: phone,
});

module.exports = {
  registerBranchValidationSchema,
  updateBranchValidationSchema,
};
