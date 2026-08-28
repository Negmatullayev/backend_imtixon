const {
  createStudentGroup,
  getStudentGroups,
  getStudentGroupById,
  updateStudentGroup,
  deleteStudentGroup,
} = require("../controllers/studentGroupController");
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
  registerStudentGroupValidationSchema,
  updateStudentGroupValidationSchema,
} = require("../validation/studentGroupValidation");

/** @swagger
 * tags:
 *   name: StudentGroup
 *   description: Student va Group bog'lanishini boshqarish API
 */
/** @swagger
 * /api/student-groups:
 *   post:
 *     summary: Student va Group bog'lanishini yaratish
 *     tags: [StudentGroup]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, group_id]
 *             properties:
 *               student_id: { type: string }
 *               group_id: { type: string }
 *     responses: { 201: { description: Bog'lanish yaratildi } }
 *   get:
 *     summary: Barcha StudentGroup yozuvlarini olish
 *     tags: [StudentGroup]
 *     responses: { 200: { description: Bog'lanishlar ro'yxati } }
 */
/** @swagger
 * /api/student-groups/{id}:
 *   get:
 *     summary: ID bo'yicha StudentGroup olish
 *     tags: [StudentGroup]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish topildi } }
 *   patch:
 *     summary: StudentGroupni yangilash
 *     tags: [StudentGroup]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: string }
 *               group_id: { type: string }
 *     responses: { 200: { description: Bog'lanish yangilandi } }
 *   delete:
 *     summary: StudentGroupni o'chirish
 *     tags: [StudentGroup]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish o'chirildi } }
 */
router.post("/", validate(registerStudentGroupValidationSchema), createStudentGroup);
router.get("/", getStudentGroups);
router.get("/:id", getStudentGroupById);
router.patch("/:id", validate(updateStudentGroupValidationSchema), updateStudentGroup);
router.delete("/:id", deleteStudentGroup);

module.exports = router;
