const express = require("express");
const {
  analyzeMeeting,
  getMeetings,
  getMeeting,
  deleteMeeting,
} = require("../controllers/meetingController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/analyze", analyzeMeeting);
router.get("/", getMeetings);
router.get("/:id", getMeeting);
router.delete("/:id", deleteMeeting);

module.exports = router;
