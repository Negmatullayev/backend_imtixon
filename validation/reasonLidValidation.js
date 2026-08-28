const Joi = require("joi");

const registerReasonLidValidationSchema = Joi.object({
  reason_lid: Joi.string().required().trim().min(2).max(255),
});
const updateReasonLidValidationSchema = Joi.object({
  reason_lid: Joi.string().trim().min(2).max(255),
});

module.exports = {
  registerReasonLidValidationSchema,
  updateReasonLidValidationSchema,
};
