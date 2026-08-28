const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");
const { createCrudRouter } = require("./routeFactory");

/** @swagger
 * tags:
 *   name: Payment
 *   description: To'lovlarni boshqarish API
 */
/** @swagger
 * /api/payments:
 *   post:
 *     summary: Yangi to'lov yaratish
 *     tags: [Payment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, payment_date, price]
 *             properties:
 *               student_id: { type: string }
 *               payment_last_date: { type: string, format: date }
 *               payment_date: { type: string, format: date }
 *               price: { type: number, example: 500000 }
 *               is_paid: { type: boolean, example: true }
 *               total_attent: { type: integer, example: 12 }
 *     responses: { 201: { description: To'lov yaratildi } }
 *   get:
 *     summary: Barcha to'lovlarni olish
 *     tags: [Payment]
 *     responses: { 200: { description: To'lovlar ro'yxati } }
 */
/** @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: ID bo'yicha to'lov olish
 *     tags: [Payment]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: To'lov topildi } }
 *   patch:
 *     summary: To'lovni yangilash
 *     tags: [Payment]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: string }
 *               payment_last_date: { type: string, format: date }
 *               payment_date: { type: string, format: date }
 *               price: { type: number }
 *               is_paid: { type: boolean }
 *               total_attent: { type: integer }
 *     responses: { 200: { description: To'lov yangilandi } }
 *   delete:
 *     summary: To'lovni o'chirish
 *     tags: [Payment]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: To'lov o'chirildi } }
 */
module.exports = createCrudRouter({
  create: createPayment,
  getAll: getPayments,
  getById: getPaymentById,
  update: updatePayment,
  remove: deletePayment,
});
