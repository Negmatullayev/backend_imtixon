const {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
  searchGroup,
} = require("../controllers/groupController");
const { Router } = require("express");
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
  registerGroupValidationSchema,
  updateGroupValidationSchema,
} = require("../validation/groupValidation");
const router = Router();

/** @swagger
 * tags:
 *   name: Group
 *   description: Grouplarni boshqarish API
 */
/** @swagger
 * /api/groups:
 *   post:
 *     summary: Yangi group yaratish
 *     tags: [Group]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [group_name, lesson_start_time, lesson_continuous, lesson_week_day, branch_id, group_stage_id]
 *             properties:
 *               group_name: { type: string, example: Beginner A }
 *               lesson_start_time: { type: string, example: "09:00" }
 *               lesson_continuous: { type: string, example: "90" }
 *               lesson_week_day: { type: string, example: Monday Wednesday Friday }
 *               room_number: { type: string, example: "101" }
 *               room_floor: { type: integer, example: 1 }
 *               branch_id: { type: string }
 *               group_stage_id: { type: string }
 *               lessons_quant: { type: integer, example: 12 }
 *               is_active: { type: boolean, example: true }
 *     responses: { 201: { description: Group yaratildi } }
 *   get:
 *     summary: Barcha grouplarni olish
 *     tags: [Group]
 *     responses: { 200: { description: Grouplar ro'yxati } }
 */
/** @swagger
 * /api/groups/search:
 *   get:
 *     summary: Group qidirish
 *     tags: [Group]
 *     parameters: [{ in: query, name: query, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Qidiruv natijasi } }
 */
/** @swagger
 * /api/groups/{id}:
 *   get:
 *     summary: ID bo'yicha group olish
 *     tags: [Group]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Group topildi } }
 *   patch:
 *     summary: Groupni yangilash
 *     tags: [Group]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_name: { type: string }
 *               lesson_start_time: { type: string }
 *               lesson_continuous: { type: string }
 *               lesson_week_day: { type: string }
 *               room_number: { type: string }
 *               room_floor: { type: integer }
 *               branch_id: { type: string }
 *               group_stage_id: { type: string }
 *               lessons_quant: { type: integer }
 *               is_active: { type: boolean }
 *     responses: { 200: { description: Group yangilandi } }
 *   delete:
 *     summary: Groupni o'chirish
 *     tags: [Group]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Group o'chirildi } }
 */
router.post("/", validate(registerGroupValidationSchema), createGroup);
router.get("/", getGroups);
router.get("/search", searchGroup);
router.get("/:id", getGroupById);
router.patch("/:id", validate(updateGroupValidationSchema), updateGroup);
router.delete("/:id", deleteGroup);

module.exports = router;
