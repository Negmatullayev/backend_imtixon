const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const { createCrudRouter } = require("./routeFactory");

/** @swagger
 * tags:
 *   name: Student
 *   description: Studentlarni boshqarish API
 */
/** @swagger
 * /api/students:
 *   post:
 *     summary: Yangi student yaratish
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number]
 *             properties:
 *               lid_id: { type: string }
 *               first_name: { type: string, example: Ali }
 *               last_name: { type: string, example: Valiyev }
 *               phone_number: { type: string, example: "+998901234567" }
 *               bithday: { type: string, format: date }
 *               gender: { type: string, enum: [male, female] }
 *     responses: { 201: { description: Student yaratildi } }
 *   get:
 *     summary: Barcha studentlarni olish
 *     tags: [Student]
 *     responses: { 200: { description: Studentlar ro'yxati } }
 */
/** @swagger
 * /api/students/{id}:
 *   get:
 *     summary: ID bo'yicha student olish
 *     tags: [Student]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Student topildi } }
 *   patch:
 *     summary: Studentni yangilash
 *     tags: [Student]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               lid_id: { type: string }
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string }
 *               bithday: { type: string, format: date }
 *               gender: { type: string, enum: [male, female] }
 *     responses: { 200: { description: Student yangilandi } }
 *   delete:
 *     summary: Studentni o'chirish
 *     tags: [Student]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Student o'chirildi } }
 */
module.exports = createCrudRouter({
  create: createStudent,
  getAll: getStudents,
  getById: getStudentById,
  update: updateStudent,
  remove: deleteStudent,
});
