const { Router } = require("express");
const router = Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
} = require("../controllers/product.controller");

const {
  productValidationSchema,
  UpdateProductValidationSchema,
} = require("../validation/productValidation.js");

const validateSchema = (schema) => (req, res, next) => {
  const ValidationResult = schema.validate(req.body);

  if (ValidationResult.error) {
    return res.status(400).json({
      message: ValidationResult.error.details[0].message,
    });
  }

  next();
};

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Mahsulotlarni boshqarish API
 */

/**
 * @swagger
 * /product/createProduct:
 *   post:
 *     summary: Yangi mahsulot yaratish
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Mahsulot muvaffaqiyatli yaratildi.
 *       400:
 *         description: Validation xatosi.
 *       500:
 *         description: Server xatosi.
 */
router.post(
  "/createProduct",
  validateSchema(productValidationSchema),
  createProduct,
);

/**
 * @swagger
 * /product/getProducts:
 *   get:
 *     summary: Barcha mahsulotlarni olish
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Mahsulotlar ro'yxati.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getProducts", getProducts);

/**
 * @swagger
 * /product/getProductById/{id}:
 *   get:
 *     summary: ID bo'yicha mahsulotni olish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mahsulot topildi.
 *       404:
 *         description: Mahsulot topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getProductById/:id", getProductById);

/**
 * @swagger
 * /product/updateProduct/{id}:
 *   put:
 *     summary: Mahsulotni yangilash
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Mahsulot muvaffaqiyatli yangilandi.
 *       400:
 *         description: Validation xatosi.
 *       404:
 *         description: Mahsulot topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.put(
  "/updateProduct/:id",
  validateSchema(UpdateProductValidationSchema),
  updateProduct,
);

/**
 * @swagger
 * /product/deleteProduct/{id}:
 *   delete:
 *     summary: Mahsulotni o'chirish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mahsulot muvaffaqiyatli o'chirildi.
 *       404:
 *         description: Mahsulot topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.delete("/deleteProduct/:id", deleteProduct);

/**
 * @swagger
 * /product/searchProduct:
 *   get:
 *     summary: Mahsulotni qidirish
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari.
 *       400:
 *         description: Noto'g'ri search query.
 *       500:
 *         description: Server xatosi.
 */
router.get("/searchProduct", searchProduct);

module.exports = router;
