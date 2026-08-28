const { Schema, model } = require("mongoose");

const groupSchema = new Schema({
  group_name: { type: String, required: true, trim: true },
  lesson_start_time: { type: String, required: true },
  lesson_continuous: { type: String, required: true },
  lesson_week_day: { type: String, required: true },
  room_number: { type: String },
  room_floor: { type: Number },
  branch_id: {
    type: Schema.Types.ObjectId,
    ref: "Branch",
    required: true,
  },
  group_stage_id: {
    type: Schema.Types.ObjectId,
    ref: "Stage",
    required: true,
  },
  lessons_quant: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
});

const Group = model("Group", groupSchema);

module.exports = { Group };
