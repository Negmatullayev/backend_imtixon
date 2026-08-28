const express = require("express");
const { connect } = require("mongoose");
const cors = require("cors");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const app = express();

app.use(express.json());
app.use(cors());

async function connectToDB() {
  try {
    await connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB error:", error.message);
  }
}
connectToDB();

const stuffRoutes = require("./routes/stuffRoutes");
const roleRoutes = require("./routes/roleRoutes");
const lidStatusRoutes = require("./routes/lidStatusRoutes");
const reasonRoutes = require("./routes/reasonLidRoutes");
const branchRoutes = require("./routes/branchRoutes");
const stageRoutes = require("./routes/stageRoutes");
const lidRoutes = require("./routes/lidRoutes");
const studentRoutes = require("./routes/studentRoutes");
const groupRoutes = require("./routes/groupRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const studentGroupRoutes = require("./routes/studentGroupRoutes");
const studentLessonRoutes = require("./routes/studentLessonRoutes");
const groupStuffRoutes = require("./routes/groupStuffRoutes");
const stuffRoleRoutes = require("./routes/stuffRoleRoutes");

app.use("/stuff", stuffRoutes);
app.use("/roles", roleRoutes);
app.use("/api/lid-statuses", lidStatusRoutes);
app.use("/api/reasons", reasonRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/stages", stageRoutes);
app.use("/api/lids", lidRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/student-groups", studentGroupRoutes);
app.use("/api/student-lessons", studentLessonRoutes);
app.use("/api/group-stuff", groupStuffRoutes);
app.use("/api/stuff-roles", stuffRoleRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

const swaggerDocs = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Education Management API",
      version: "1.0.0",
      description: "Lid, student, group, lesson, payment va xodimlar API",
    },
    tags: [
      { name: "Stuff", description: "Xodimlarni boshqarish API" },
      { name: "Role", description: "Rollarni boshqarish API" },
      {
        name: "StuffRole",
        description: "Stuff va Role bog'lanishini boshqarish API",
      },
      { name: "Student", description: "Studentlarni boshqarish API" },
      {
        name: "StudentLesson",
        description: "Student va Lesson bog'lanishini boshqarish API",
      },
      {
        name: "StudentGroup",
        description: "Student va Group bog'lanishini boshqarish API",
      },
      { name: "Stage", description: "Stage boshqarish API" },
      { name: "ReasonLid", description: "Lid sabablarini boshqarish API" },
      { name: "Payment", description: "To'lovlarni boshqarish API" },
      { name: "LidStatus", description: "Lid statuslarni boshqarish API" },
      { name: "Lid", description: "Lidlarni boshqarish API" },
      { name: "Lesson", description: "Darslarni boshqarish API" },
      {
        name: "GroupStuff",
        description: "Group va Stuff bog'lanishini boshqarish API",
      },
      { name: "Group", description: "Grouplarni boshqarish API" },
      { name: "Branch", description: "Filiallarni boshqarish API" },
    ],
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: ["./routes/*.js"],
});

swaggerDocs.servers = [{ url: `http://localhost:${PORT}` }];
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
