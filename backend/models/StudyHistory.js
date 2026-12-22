
import mongoose from "mongoose";

const studyHistorySchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        type: {
            type: String,
            enum: [
                "chat",
                "notes",
                "quiz",
                "summary",
                "flashcards"
            ],
            required: true
        },

        content: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const StudyHistory = mongoose.model(
    "StudyHistory",
    studyHistorySchema
);

export default StudyHistory;
