import express from "express";
import StudyTask from "../models/StudyTask.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET: Logged-in user's planner tasks
router.get("/", authMiddleware, async (req, res) => {
    try {
        const tasks = await StudyTask.find({
            userId: req.userId
        }).sort({ deadline: 1, createdAt: -1 });

        res.status(200).json({
            success: true,
            tasks
        });
    } catch (error) {
        console.error("Get Planner Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to fetch planner tasks."
        });
    }
});

// POST: Save generated planner tasks
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { planTitle, dailyPlan } = req.body;

        if (!Array.isArray(dailyPlan) || dailyPlan.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Daily plan is required."
            });
        }

        const tasksToSave = [];

        dailyPlan.forEach((dayItem) => {
            const taskList = Array.isArray(dayItem.tasks)
                ? dayItem.tasks
                : [dayItem.tasks];

            taskList.forEach((taskText) => {
                if (typeof taskText !== "string" || !taskText.trim()) return;

                tasksToSave.push({
                    userId: req.userId,
                    planTitle: planTitle || "My Study Plan",
                    subject: dayItem.topic || "General Study",
                    task: taskText.trim(),
                    day: Number(dayItem.day) || 1,
                    deadline: dayItem.date ? new Date(dayItem.date) : null
                });
            });
        });

        if (tasksToSave.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid tasks found."
            });
        }

        const savedTasks = await StudyTask.insertMany(tasksToSave);

        res.status(201).json({
            success: true,
            message: "Study plan saved successfully.",
            tasks: savedTasks
        });
    } catch (error) {
        console.error("Save Planner Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to save study plan."
        });
    }
});

// PATCH: Update task status
router.patch("/:id", authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;

        if (!["pending", "completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status."
            });
        }

        const task = await StudyTask.findOne({
            _id: req.params.id,
            userId: req.userId
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Planner task not found."
            });
        }

        task.status = status;
        task.completedAt = status === "completed" ? new Date() : null;

        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully.",
            task
        });
    } catch (error) {
        console.error("Update Planner Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to update task."
        });
    }
});

// DELETE: Delete a planner task
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const task = await StudyTask.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Planner task not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully."
        });
    } catch (error) {
        console.error("Delete Planner Error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to delete task."
        });
    }
});

export default router;