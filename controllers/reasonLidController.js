const { ReasonLid } = require("../models/ReasonLidSchema");
const { createCrudController } = require("./crudController");

const {
  create: createReasonLid,
  getAll: getReasonLids,
  getById: getReasonLidById,
  update: updateReasonLid,
  remove: deleteReasonLid,
} = createCrudController({
  Model: ReasonLid,
  name: "Reason lid",
  plural: "reason lids",
});

module.exports = {
  createReasonLid,
  getReasonLids,
  getReasonLidById,
  updateReasonLid,
  deleteReasonLid,
};
