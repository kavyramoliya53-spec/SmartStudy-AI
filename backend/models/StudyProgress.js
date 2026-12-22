
import mongoose from "mongoose";

const studyProgressSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        totalNotes: {
            type: Number,
            default: 0
        },

        totalQuizzes: {
            type: Number,
            default: 0
        },

        totalFlashcards: {
            type: Number,
            default: 0
        },

        completedQuizzes: {
            type: Number,
            default: 0
        },

        averageQuizScore: {
            type: Number,
            default: 0
        },

        totalStudySessions: {
            type: Number,
            default: 0
        },

        studyActivity: [
            {
                date: {
                    type: String,
                    required: true
                },
                count: {
                    type: Number,
                    default: 0
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

const StudyProgress = mongoose.model(
    "StudyProgress",
    studyProgressSchema
);

export default StudyProgress;
