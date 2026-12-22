
import express from "express";

import {
    generateAIResponse,
    generateStudyNotes,
    generateQuiz,
    generateSummary,
    generateFlashcards,
    generateStudyPlan

} from "../services/geminiService.js";

const router = express.Router();

// =====================================
// AI CHAT
// =====================================

router.post("/chat", async (req, res) => {
    try {
        const { message } = req.body || {};

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question."
            });
        }

        const reply = await generateAIResponse(message);

        return res.status(200).json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("AI Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// =====================================
// AI NOTES GENERATOR
// =====================================

router.post("/generate-notes", async (req, res) => {
    try {
        const {
            subject,
            topic,
            difficulty,
            length
        } = req.body || {};

        if (
            typeof subject !== "string" ||
            !subject.trim() ||
            typeof topic !== "string" ||
            !topic.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Subject and topic are required."
            });
        }

        const allowedDifficulties = [
            "Beginner",
            "Intermediate",
            "Advanced"
        ];

        const allowedLengths = [
            "Short",
            "Medium",
            "Detailed"
        ];

        if (
            !allowedDifficulties.includes(difficulty) ||
            !allowedLengths.includes(length)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid difficulty or length."
            });
        }

        const notes = await generateStudyNotes({
            subject: subject.trim(),
            topic: topic.trim(),
            difficulty,
            length
        });

        return res.status(200).json({
            success: true,
            message: "Notes generated successfully.",
            notes
        });

    } catch (error) {
        console.error("Notes Generation Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// =====================================
// AI QUIZ GENERATOR
// =====================================

router.post("/generate-quiz", async (req, res) => {
    try {
        const {
            subject,
            topic,
            difficulty,
            questionCount
        } = req.body || {};

        if (
            typeof subject !== "string" ||
            !subject.trim() ||
            typeof topic !== "string" ||
            !topic.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Subject and topic are required."
            });
        }

        const allowedDifficulties = [
            "Beginner",
            "Intermediate",
            "Advanced"
        ];

        const allowedCounts = [5, 10, 15];

        if (
            !allowedDifficulties.includes(difficulty) ||
            !allowedCounts.includes(Number(questionCount))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid difficulty or question count."
            });
        }

        const questions = await generateQuiz({
            subject: subject.trim(),
            topic: topic.trim(),
            difficulty,
            questionCount: Number(questionCount)
        });

        return res.status(200).json({
            success: true,
            message: "Quiz generated successfully.",
            questions
        });

    } catch (error) {
        console.error("Quiz Generation Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// AI TEXT SUMMARIZER
router.post("/summarize", async (req, res) => {
    try {
        const { text, length } = req.body || {};

        if (!text || text.trim().length < 20) {
            return res.status(400).json({
                success: false,
                message: "Please enter at least 20 characters."
            });
        }

        const summary = await generateSummary({
            text,
            length: length || "Medium"
        });

        res.status(200).json({
            success: true,
            summary
        });

    } catch (error) {
        console.error("Summarizer Error:", error);

        res.status(500).json({
            success: false,
            message: error.message || "Summary generation failed."
        });
    }
});



router.post("/generate-flashcards", async (req, res) => {
    try {
        const {
            subject,
            topic,
            difficulty,
            cardCount
        } = req.body;

        if (!subject || !topic || !difficulty || !cardCount) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        const flashcards = await generateFlashcards({
            subject,
            topic,
            difficulty,
            cardCount
        });

        res.status(200).json({
            success: true,
            flashcards
        });

    } catch (error) {
        console.error("Flashcards Error:", error);

        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Flashcards generation failed."
        });
    }
});



router.post("/generate-study-plan", async (req, res) => {
    try {
        const {
            subject,
            topics,
            examDate,
            hoursPerDay
        } = req.body;

        if (!subject || !topics || !examDate || !hoursPerDay) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        if (
            !Number.isFinite(Number(hoursPerDay)) ||
            Number(hoursPerDay) <= 0 ||
            Number(hoursPerDay) > 24
        ) {
            return res.status(400).json({
                success: false,
                message: "Study hours must be between 1 and 24."
            });
        }

        const studyPlan = await generateStudyPlan({
            subject,
            topics,
            examDate,
            hoursPerDay
        });

        res.status(200).json({
            success: true,
            studyPlan
        });

    } catch (error) {
        console.error("Study Plan Error:", error);

        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Study plan generation failed."
        });
    }
});



export default router;
