const { Stage } = require("../models/StageSchema");
const { createCrudController } = require("./crudController");

const {
  create: createStage,
  getAll: getStages,
  getById: getStageById,
  update: updateStage,
  remove: deleteStage,
} = createCrudController({ Model: Stage, name: "Stage", plural: "stages" });

module.exports = {
  createStage,
  getStages,
  getStageById,
  updateStage,
  deleteStage,
};
