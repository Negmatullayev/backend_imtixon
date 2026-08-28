const { Lid } = require("../models/LidSchema");
const { createCrudController } = require("./crudController");

const {
  create: createLid,
  getAll: getLids,
  getById: getLidById,
  update: updateLid,
  remove: deleteLid,
} = createCrudController({
  Model: Lid,
  name: "Lid",
  plural: "lids",
  populate: [
    "lid_stage_id",
    "trial_lesson_group_id",
    "lid_status_id",
    "cancel_reason_id",
  ],
});

const searchLid = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query)
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    const lids = await Lid.find({
      $or: [
        { first_name: { $regex: query, $options: "i" } },
        { last_name: { $regex: query, $options: "i" } },
        { phone_number: { $regex: query, $options: "i" } },
      ],
    }).populate(
      "lid_stage_id trial_lesson_group_id lid_status_id cancel_reason_id",
    );
    res.json({ success: true, innerData: lids });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createLid,
  getLids,
  getLidById,
  updateLid,
  deleteLid,
  searchLid,
};
