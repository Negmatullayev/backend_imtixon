const {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} = require("../controllers/lessonController");
const { createCrudRouter } = require("./routeFactory");

/** @swagger
 * tags:
 *   name: Lesson
 *   description: Darslarni boshqarish API
 */
/** @swagger
 * /api/lessons:
 *   post:
 *     summary: Yangi dars yaratish
 *     tags: [Lesson]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [lesson_theme, lesson_number, group_id, lesson_date]
 *             properties:
 *               lesson_theme: { type: string, example: Present Simple }
 *               lesson_number: { type: integer, example: 1 }
 *               group_id: { type: string }
 *               lesson_date: { type: string, format: date }
 *     responses: { 201: { description: Dars yaratildi } }
 *   get:
 *     summary: Barcha darslarni olish
 *     tags: [Lesson]
 *     responses: { 200: { description: Darslar ro'yxati } }
 */
/** @swagger
 * /api/lessons/{id}:
 *   get:
 *     summary: ID bo'yicha dars olish
 *     tags: [Lesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Dars topildi } }
 *   patch:
 *     summary: Darsni yangilash
 *     tags: [Lesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lesson_theme: { type: string }
 *               lesson_number: { type: integer }
 *               group_id: { type: string }
 *               lesson_date: { type: string, format: date }
 *     responses: { 200: { description: Dars yangilandi } }
 *   delete:
 *     summary: Darsni o'chirish
 *     tags: [Lesson]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Dars o'chirildi } }
 */
module.exports = createCrudRouter({
  create: createLesson,
  getAll: getLessons,
  getById: getLessonById,
  update: updateLesson,
  remove: deleteLesson,
});
