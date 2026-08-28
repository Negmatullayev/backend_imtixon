const { Router } = require("express");
const router = Router();
const {
  createLidStatus,
  getLidStatuses,
  getLidStatusById,
  updateLidStatus,
  deleteLidStatus,
} = require("../controllers/lidStatusController");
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
  registerLidStatusValidationSchema,
  updateLidStatusValidationSchema,
} = require("../validation/lidStatusValidation");

/**
 * @swagger
 * tags:
 *   name: LidStatus
 *   description: Lid statuslarni boshqarish API
 */
/**
 * @swagger
 * /api/lid-statuses:
 *   post:
 *     summary: Yangi lid status yaratish
 *     tags: [LidStatus]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, example: Yangi }
 *     responses:
 *       201: { description: Lid status yaratildi }
 *       500: { description: Server xatosi }
 */
router.post("/", validate(registerLidStatusValidationSchema), createLidStatus);
/**
 * @swagger
 * /api/lid-statuses:
 *   get:
 *     summary: Barcha lid statuslarni olish
 *     tags: [LidStatus]
 *     responses:
 *       200: { description: Lid statuslar ro'yxati }
 */
router.get("/", getLidStatuses);
/**
 * @swagger
 * /api/lid-statuses/{id}:
 *   get:
 *     summary: ID bo'yicha lid status olish
 *     tags: [LidStatus]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Lid status topildi }
 *       404: { description: Lid status topilmadi }
 */
router.get("/:id", getLidStatusById);
/**
 * @swagger
 * /api/lid-statuses/{id}:
 *   patch:
 *     summary: Lid statusni yangilash
 *     tags: [LidStatus]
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
 *               status: { type: string }
 *     responses:
 *       200: { description: Lid status yangilandi }
 *       404: { description: Lid status topilmadi }
 */
router.patch("/:id", validate(updateLidStatusValidationSchema), updateLidStatus);
/**
 * @swagger
 * /api/lid-statuses/{id}:
 *   delete:
 *     summary: Lid statusni o'chirish
 *     tags: [LidStatus]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Lid status o'chirildi }
 *       404: { description: Lid status topilmadi }
 */
router.delete("/:id", deleteLidStatus);

module.exports = router;
