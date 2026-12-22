import mongoose from "mongoose";

const studyTaskSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        planTitle: {
            type: String,
            default: "My Study Plan"
        },

        subject: {
            type: String,
            required: true,
            trim: true
        },

        task: {
            type: String,
            required: true,
            trim: true
        },

        day: {
            type: Number,
            default: 1
        },

        deadline: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["pending", "completed"],
            default: "pending"
        },

        completedAt: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
);

const StudyTask = mongoose.model("StudyTask", studyTaskSchema);

export default StudyTask;