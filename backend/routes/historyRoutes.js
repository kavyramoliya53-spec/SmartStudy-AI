
import express from "express";
import StudyHistory from "../models/StudyHistory.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// SAVE STUDY HISTORY
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, type, content } = req.body;

        if (!title || !type || content === undefined || content === null) {
            return res.status(400).json({
                success: false,
                message: "Title, type and content are required."
            });
        }

        const allowedTypes = [
            "chat",
            "notes",
            "quiz",
            "summary",
            "flashcards"
        ];

        if (!allowedTypes.includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid history type."
            });
        }

        const history = await StudyHistory.create({
            userId: req.userId,
            title,
            type,
            content
        });

        res.status(201).json({
            success: true,
            message: "Study history saved successfully.",
            history
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to save study history.",
            error: error.message
        });
    }
});


// GET LOGGED-IN USER HISTORY
router.get("/", authMiddleware, async (req, res) => {
    try {
        const history = await StudyHistory.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: history.length,
            history
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch study history.",
            error: error.message
        });
    }
});


// DELETE ONE HISTORY ITEM
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const history = await StudyHistory.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!history) {
            return res.status(404).json({
                success: false,
                message: "History item not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "History deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete history.",
            error: error.message
        });
    }
});

export default router;
