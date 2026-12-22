import express from "express";
import StudyHistory from "../models/StudyHistory.js";
import StudyProgress from "../models/StudyProgress.js";
import StudySession from "../models/StudySession.js";
import authMiddleware from "../middleware/authMiddleware.js";
import StudyTask from "../models/StudyTask.js";
import mongoose from "mongoose";


const router = express.Router();

// ======================================
// START STUDY SESSION

router.post("/session/start", authMiddleware, async (req, res) => {
    try {
        const userId = req.userId;
        const now = new Date();

        // Find any unfinished sessions from previous attempts
        const activeSessions = await StudySession.find({
            userId,
            status: { $in: ["running", "paused"] }
        });

        // Safely complete old sessions and preserve their time
        for (const oldSession of activeSessions) {
            let totalSeconds = oldSession.accumulatedSeconds || 0;

            if (oldSession.status === "running" && oldSession.lastResumedAt) {
                const extraSeconds = Math.max(
                    0,
                    Math.floor(
                        (now.getTime() -
                            new Date(oldSession.lastResumedAt).getTime()) / 1000
                    )
                );

                totalSeconds += extraSeconds;
            }

            oldSession.accumulatedSeconds = totalSeconds;
            oldSession.durationSeconds = totalSeconds;
            oldSession.status = "completed";
            oldSession.endedAt = now;
            oldSession.lastResumedAt = null;

            await oldSession.save();
        }

        // Create a fresh session
        const session = await StudySession.create({
            userId,
            startedAt: now,
            lastResumedAt: now,
            accumulatedSeconds: 0,
            durationSeconds: 0,
            status: "running"
        });

        return res.status(201).json({
            success: true,
            message: "Study session started.",
            session
        });

    } catch (error) {
        console.error("Start Session Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to start study session."
        });
    }
});

// ======================================
// PAUSE STUDY SESSION
// ======================================
router.post("/session/pause", authMiddleware, async (req, res) => {
    try {
        const session = await StudySession.findOne({
            userId: req.userId,
            status: "running"
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "No running study session found."
            });
        }

        const now = new Date();

        const elapsedSeconds = Math.max(
            0,
            Math.floor(
                (now.getTime() - new Date(session.lastResumedAt).getTime()) / 1000
            )
        );

        session.accumulatedSeconds =
            (session.accumulatedSeconds || 0) + elapsedSeconds;

        session.durationSeconds = session.accumulatedSeconds;
        session.lastResumedAt = null;
        session.status = "paused";

        await session.save();

        res.json({
            success: true,
            message: "Study session paused.",
            durationSeconds: session.durationSeconds
        });

    } catch (error) {
        console.error("Pause Session Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to pause study session."
        });
    }
});

// ======================================
// RESUME STUDY SESSION
// ======================================
router.post("/session/resume", authMiddleware, async (req, res) => {
    try {
        const session = await StudySession.findOne({
            userId: req.userId,
            status: "paused"
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "No paused study session found."
            });
        }

        session.lastResumedAt = new Date();
        session.status = "running";

        await session.save();

        res.json({
            success: true,
            message: "Study session resumed.",
            durationSeconds: session.accumulatedSeconds
        });

    } catch (error) {
        console.error("Resume Session Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to resume study session."
        });
    }
});

// ======================================
// STOP STUDY SESSION
// ======================================
router.post("/session/stop", authMiddleware, async (req, res) => {
    try {
        const session = await StudySession.findOne({
            userId: req.userId,
            status: { $in: ["running", "paused"] }
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "No active study session found."
            });
        }

        if (session.status === "running" && session.lastResumedAt) {
            const now = new Date();

            const elapsedSeconds = Math.max(
                0,
                Math.floor(
                    (now.getTime() -
                        new Date(session.lastResumedAt).getTime()) / 1000
                )
            );

            session.accumulatedSeconds =
                (session.accumulatedSeconds || 0) + elapsedSeconds;
        }

        session.durationSeconds = session.accumulatedSeconds || 0;
        session.endedAt = new Date();
        session.lastResumedAt = null;
        session.status = "completed";

        await session.save();

        res.json({
            success: true,
            message: "Study session completed.",
            durationSeconds: session.durationSeconds
        });

    } catch (error) {
        console.error("Stop Session Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to stop study session."
        });
    }
});

// ======================================
// GET COMPLETE DASHBOARD DATA
// ======================================
router.get("/", authMiddleware, async (req, res) => {
    try {
        const userId = req.userId;

        const history = await StudyHistory.find({ userId })
            .sort({ createdAt: -1 })
            .lean();

        // Count AI activities
        const counts = {
            totalChats: 0,
            totalNotes: 0,
            totalQuizzes: 0,
            totalFlashcards: 0,
            totalSummaries: 0
        };

        history.forEach((item) => {
            switch (item.type) {
                case "chat":
                    counts.totalChats++;
                    break;
                case "notes":
                    counts.totalNotes++;
                    break;
                case "quiz":
                    counts.totalQuizzes++;
                    break;
                case "flashcards":
                    counts.totalFlashcards++;
                    break;
                case "summary":
                    counts.totalSummaries++;
                    break;
                default:
                    break;
            }
        });

        const progress = await StudyProgress.findOne({ userId }).lean();

        // Recent activity
        const recentActivity = history.slice(0, 5).map((item) => ({
            id: item._id,
            title: item.title,
            type: item.type,
            createdAt: item.createdAt
        }));

        // ======================================
        // CALCULATE TOTAL STUDY TIME
        // ======================================
        const sessions = await StudySession.find({ userId }).lean();

        const now = Date.now();

        const studyTimeSeconds = sessions.reduce((total, session) => {
            let seconds = 0;

            if (session.status === "completed") {
                seconds = session.durationSeconds || 0;
            } else if (session.status === "paused") {
                seconds = session.accumulatedSeconds || 0;
            } else if (session.status === "running") {
                seconds = session.accumulatedSeconds || 0;

                if (session.lastResumedAt) {
                    const currentSeconds = Math.max(
                        0,
                        Math.floor(
                            (now - new Date(session.lastResumedAt).getTime()) / 1000
                        )
                    );

                    seconds += currentSeconds;
                }
            }

            return total + seconds;
        }, 0);

        // ======================================
        // LAST 7 DAYS ACTIVITY
        // ======================================
        const studyActivity = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);

            const dateKey = date.toISOString().slice(0, 10);

            const count = history.filter((item) => {
                const itemDate = new Date(item.createdAt)
                    .toISOString()
                    .slice(0, 10);

                return itemDate === dateKey;
            }).length;

            studyActivity.push({
                date: dateKey,
                count
            });
        }

        // ======================================
        // DASHBOARD RESPONSE
        // ======================================
        res.status(200).json({
            success: true,
            dashboard: {
                ...counts,
                totalStudySessions: history.length,
                completedQuizzes: progress?.completedQuizzes || 0,
                averageQuizScore: progress?.averageQuizScore || 0,

                studyTimeSeconds,
                studyTimeMinutes: Math.floor(studyTimeSeconds / 60),

                studyActivity,
                recentActivity
            }
        });

    } catch (error) {
        console.error("Dashboard Progress Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data."
        });
    }
});



export default router;
