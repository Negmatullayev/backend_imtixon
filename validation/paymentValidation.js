const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerPaymentValidationSchema = Joi.object({
  student_id: id.required(),
  payment_last_date: Joi.date().optional(),
  payment_date: Joi.date().required(),
  price: Joi.number().required().min(0),
  is_paid: Joi.boolean().optional(),
  total_attent: Joi.number().integer().min(0).optional(),
});
const updatePaymentValidationSchema = Joi.object({
  student_id: id,
  payment_last_date: Joi.date(),
  payment_date: Joi.date(),
  price: Joi.number().min(0),
  is_paid: Joi.boolean(),
  total_attent: Joi.number().integer().min(0),
});

module.exports = {
  registerPaymentValidationSchema,
  updatePaymentValidationSchema,
};
