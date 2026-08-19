const express = require("express");
const { connect } = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database
async function connectToDB() {
  try {
    await connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("DB error:", error.message);
  }
}

connectToDB();

// Routes
const userRoutes = require("./routes/userRoute");
const carRoutes = require("./routes/carRoute.js");
const productRoutes = require("./routes/productRoute.js");
const houseRoutes = require("./routes/HouseRoute.js");

app.use("/users", userRoutes);
app.use("/car", carRoutes);
app.use("/product", productRoutes);
app.use("/api/house", houseRoutes);

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Backend API",
      version: "1.0.0",
      description: "Backend API documentation",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
