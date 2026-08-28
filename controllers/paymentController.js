const { Payment } = require("../models/PaymentSchema");
const { createCrudController } = require("./crudController");

const {
  create: createPayment,
  getAll: getPayments,
  getById: getPaymentById,
  update: updatePayment,
  remove: deletePayment,
} = createCrudController({
  Model: Payment,
  name: "Payment",
  plural: "payments",
  populate: ["student_id"],
});

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
};
