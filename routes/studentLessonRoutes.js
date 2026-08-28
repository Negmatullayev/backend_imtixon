const {
  createStudentLesson,
  getStudentLessons,
  getStudentLessonById,
  updateStudentLesson,
  deleteStudentLesson,
} = require("../controllers/studentLessonController");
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
  registerStudentLessonValidationSchema,
  updateStudentLessonValidationSchema,
} = require("../validation/studentLessonValidation");

/** @swagger
 * tags:
 *   name: StudentLesson
 *   description: Student va Lesson bog'lanishini boshqarish API
 */
/** @swagger
 * /api/student-lessons:
 *   post:
 *     summary: Student va Lesson bog'lanishini yaratish
 *     tags: [StudentLesson]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [lesson_id, student_id]
 *             properties:
 *               lesson_id: { type: string }
 *               student_id: { type: string }
 *               is_there: { type: boolean, example: true }
 *               reason: { type: string, example: Kasal bo'ldi }
 *               be_paid: { type: boolean, example: false }
 *     responses: { 201: { description: Bog'lanish yaratildi } }
 *   get:
 *     summary: Barcha StudentLesson yozuvlarini olish
 *     tags: [StudentLesson]
 *     responses: { 200: { description: Bog'lanishlar ro'yxati } }
 */
/** @swagger
 * /api/student-lessons/{id}:
 *   get:
 *     summary: ID bo'yicha StudentLesson olish
 *     tags: [StudentLesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish topildi } }
 *   patch:
 *     summary: StudentLessonni yangilash
 *     tags: [StudentLesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lesson_id: { type: string }
 *               student_id: { type: string }
 *               is_there: { type: boolean }
 *               reason: { type: string }
 *               be_paid: { type: boolean }
 *     responses: { 200: { description: Bog'lanish yangilandi } }
 *   delete:
 *     summary: StudentLessonni o'chirish
 *     tags: [StudentLesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish o'chirildi } }
 */
router.post("/", validate(registerStudentLessonValidationSchema), createStudentLesson);
router.get("/", getStudentLessons);
router.get("/:id", getStudentLessonById);
router.patch("/:id", validate(updateStudentLessonValidationSchema), updateStudentLesson);
router.delete("/:id", deleteStudentLesson);

module.exports = router;
