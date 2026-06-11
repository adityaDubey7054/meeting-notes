const mongoose = require("mongoose");

const actionItemSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
      trim: true,
    },
    owner: {
      type: String,
      default: "Unassigned",
      trim: true,
    },
    deadline: {
      type: String,
      default: "No deadline",
      trim: true,
    },
  },
  { _id: false }
);

const meetingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  rawTranscript: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  actionItems: {
    type: [actionItemSchema],
    default: [],
  },
  decisions: {
    type: [String],
    default: [],
  },
  followUpEmail: {
    type: String,
    default: "",
  },
  tags: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Meeting", meetingSchema);
