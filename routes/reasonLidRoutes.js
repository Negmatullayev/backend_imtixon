const { Router } = require("express");
const router = Router();
const {
  createReasonLid,
  getReasonLids,
  getReasonLidById,
  updateReasonLid,
  deleteReasonLid,
} = require("../controllers/reasonLidController");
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
  registerReasonLidValidationSchema,
  updateReasonLidValidationSchema,
} = require("../validation/reasonLidValidation");

/**
 * @swagger
 * tags:
 *   name: ReasonLid
 *   description: Lid sabablarini boshqarish API
 */
/**
 * @swagger
 * /api/reasons:
 *   post:
 *     summary: Yangi lid sababini yaratish
 *     tags: [ReasonLid]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [reason_lid]
 *             properties:
 *               reason_lid: { type: string, example: Darsga kelmadi }
 *     responses:
 *       201: { description: Sabab yaratildi }
 */
router.post("/", validate(registerReasonLidValidationSchema), createReasonLid);
/**
 * @swagger
 * /api/reasons:
 *   get:
 *     summary: Barcha lid sabablarini olish
 *     tags: [ReasonLid]
 *     responses:
 *       200: { description: Sabablar ro'yxati }
 */
router.get("/", getReasonLids);
/**
 * @swagger
 * /api/reasons/{id}:
 *   get:
 *     summary: ID bo'yicha sababni olish
 *     tags: [ReasonLid]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Sabab topildi }
 *       404: { description: Sabab topilmadi }
 */
router.get("/:id", getReasonLidById);
/**
 * @swagger
 * /api/reasons/{id}:
 *   patch:
 *     summary: Lid sababini yangilash
 *     tags: [ReasonLid]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason_lid: { type: string, example: Darsga kelmadi }
 *     responses:
 *       200: { description: Sabab yangilandi }
 */
router.patch("/:id", validate(updateReasonLidValidationSchema), updateReasonLid);
/**
 * @swagger
 * /api/reasons/{id}:
 *   delete:
 *     summary: Lid sababini o'chirish
 *     tags: [ReasonLid]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Sabab o'chirildi }
 */
router.delete("/:id", deleteReasonLid);

module.exports = router;
