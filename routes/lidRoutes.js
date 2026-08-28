const {
  createLid,
  getLids,
  getLidById,
  updateLid,
  deleteLid,
  searchLid,
} = require("../controllers/lidController");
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
  registerLidValidationSchema,
  updateLidValidationSchema,
} = require("../validation/lidValidation");

/** @swagger
 * tags:
 *   name: Lid
 *   description: Lidlarni boshqarish API
 */
/** @swagger
 * /api/lids:
 *   post:
 *     summary: Yangi lid yaratish
 *     tags: [Lid]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number]
 *             properties:
 *               first_name: { type: string, example: Ali }
 *               last_name: { type: string, example: Valiyev }
 *               phone_number: { type: string, example: "+998901234567" }
 *               lid_stage_id: { type: string }
 *               test_date: { type: string, format: date }
 *               trial_lesson_date: { type: string, format: date }
 *               trial_lesson_time: { type: string, example: "10:00" }
 *               trial_lesson_group_id: { type: string }
 *               lid_status_id: { type: string }
 *               cancel_reason_id: { type: string }
 *     responses: { 201: { description: Lid yaratildi } }
 *   get:
 *     summary: Barcha lidlarni olish
 *     tags: [Lid]
 *     responses: { 200: { description: Lidlar ro'yxati } }
 */
/** @swagger
 * /api/lids/{id}:
 *   get:
 *     summary: ID bo'yicha lid olish
 *     tags: [Lid]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Lid topildi } }
 *   patch:
 *     summary: Lidni yangilash
 *     tags: [Lid]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string }
 *               lid_stage_id: { type: string }
 *               test_date: { type: string, format: date }
 *               trial_lesson_date: { type: string, format: date }
 *               trial_lesson_time: { type: string }
 *               trial_lesson_group_id: { type: string }
 *               lid_status_id: { type: string }
 *               cancel_reason_id: { type: string }
 *     responses: { 200: { description: Lid yangilandi } }
 *   delete:
 *     summary: Lidni o'chirish
 *     tags: [Lid]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Lid o'chirildi } }
 */
router.post("/", validate(registerLidValidationSchema), createLid);
router.get("/", getLids);
router.get("/search", searchLid);
router.get("/:id", getLidById);
router.patch("/:id", validate(updateLidValidationSchema), updateLid);
router.delete("/:id", deleteLid);

module.exports = router;
