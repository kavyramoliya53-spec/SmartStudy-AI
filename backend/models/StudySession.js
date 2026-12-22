
import mongoose from "mongoose";

const studySessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        startedAt: {
            type: Date,
            required: true
        },

        lastResumedAt: {
            type: Date,
            default: null
        },

        endedAt: {
            type: Date,
            default: null
        },

        accumulatedSeconds: {
            type: Number,
            default: 0
        },

        durationSeconds: {
            type: Number,
            default: 0
        },

        status: {
            type: String,
            enum: ["running", "paused", "completed"],
            default: "running"
        }
    },
    { timestamps: true }
);

const StudySession = mongoose.model(
    "StudySession",
    studySessionSchema
);

export default StudySession;
