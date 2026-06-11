const Meeting = require("../models/Meeting");
const { analyzeTranscript } = require("../services/geminiService");

const analyzeMeeting = async (req, res) => {
  try {
    const { transcript, title } = req.body;

    if (!transcript || !transcript.trim()) {
      return res.status(400).json({
        success: false,
        message: "Transcript is required",
      });
    }

    const analysis = await analyzeTranscript(transcript);

    const meeting = await Meeting.create({
      user: req.user._id,
      title: title?.trim() || analysis.title,
      rawTranscript: transcript,
      summary: analysis.summary,
      actionItems: analysis.actionItems || [],
      decisions: analysis.decisions || [],
      followUpEmail: analysis.followUpEmail || "",
      tags: analysis.tags || [],
    });

    return res.status(201).json({
      success: true,
      meeting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Server error while analyzing meeting",
    });
  }
};

const getMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: meetings.length,
      meetings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching meetings",
    });
  }
};

const getMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found",
      });
    }

    if (meeting.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this meeting",
      });
    }

    return res.status(200).json({
      success: true,
      meeting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching meeting",
    });
  }
};

const deleteMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found",
      });
    }

    if (meeting.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this meeting",
      });
    }

    await meeting.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Meeting deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while deleting meeting",
    });
  }
};

module.exports = {
  analyzeMeeting,
  getMeetings,
  getMeeting,
  deleteMeeting,
};
