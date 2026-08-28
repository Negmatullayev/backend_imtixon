const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");
const { Router } = require("express");
const router = Router();
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      success: false,
      message: error.details.map((detail) => detail.message).join(", "),
    });
  req.body = value;
  next();
};
const {
  registerPaymentValidationSchema,
  updatePaymentValidationSchema,
} = require("../validation/paymentValidation");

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
router.post("/", validate(registerPaymentValidationSchema), createPayment);
router.get("/", getPayments);
router.get("/:id", getPaymentById);
router.patch("/:id", validate(updatePaymentValidationSchema), updatePayment);
router.delete("/:id", deletePayment);

module.exports = router;
