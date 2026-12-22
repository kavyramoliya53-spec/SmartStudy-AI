
import { useState } from "react";
import {
    CalendarDays,
    Clock,
    BookOpen,
    Sparkles,
    CheckCircle,
    Circle,
    RefreshCw,
    Target
} from "lucide-react";

import { generateStudyPlan } from "../services/aiService";

function StudyPlanner() {

    const [subject, setSubject] = useState("");
    const [topics, setTopics] = useState("");
    const [examDate, setExamDate] = useState("");
    const [hoursPerDay, setHoursPerDay] = useState(3);

    const [studyPlan, setStudyPlan] = useState(null);
    const [completedTasks, setCompletedTasks] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const today = new Date().toISOString().split("T")[0];

    const handleGenerate = async (e) => {
        e.preventDefault();

        if (!subject.trim() || !topics.trim() || !examDate) {
            setError("Please fill in all required fields.");
            return;
        }

        if (examDate < today) {
            setError("Please select a future exam date.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setStudyPlan(null);
            setCompletedTasks({});

            const result = await generateStudyPlan({
                subject,
                topics,
                examDate,
                hoursPerDay: Number(hoursPerDay)
            });

            if (
                !result.success ||
                !Array.isArray(result.studyPlan?.dailyPlan)
            ) {
                throw new Error("Invalid study plan response.");
            }

            setStudyPlan(result.studyPlan);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to generate study plan."
            );
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = (dayIndex, taskIndex) => {
        const taskId = `${dayIndex}-${taskIndex}`;

        setCompletedTasks(prev => ({
            ...prev,
            [taskId]: !prev[taskId]
        }));
    };

    const totalTasks = studyPlan
        ? studyPlan.dailyPlan.reduce(
            (total, day) => total + (day.tasks?.length || 0), 0
        )
        : 0;

    const completedCount = Object.values(completedTasks)
        .filter(Boolean).length;

    const progress = totalTasks
        ? Math.round((completedCount / totalTasks) * 100)
        : 0;

    return (
        <div className="study-planner-page">

            {/* Header */}

            <div className="study-planner-header">

                <div>
                    <span className="study-planner-tag">
                        <Sparkles size={15} />
                        AI POWERED PLANNING
                    </span>

                    <h1>AI Study Planner</h1>

                    <p>
                        Create your personalized study schedule
                        and prepare smarter for your exams.
                    </p>
                </div>

                <div className="study-planner-header-icon">
                    <CalendarDays size={38} />
                </div>

            </div>

            {/* Form */}

            <div className="study-planner-form-card">

                <div className="study-planner-title">
                    <Target size={22} />
                    <h2>Create Your Study Plan</h2>
                </div>

                <form onSubmit={handleGenerate}>

                    <div className="study-planner-grid">

                        <div className="study-planner-field">
                            <label>Subject Name</label>

                            <input
                                type="text"
                                placeholder="e.g. Computer Science"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                            />
                        </div>

                        <div className="study-planner-field">
                            <label>Exam Date</label>

                            <input
                                type="date"
                                min={today}
                                value={examDate}
                                onChange={(e) => setExamDate(e.target.value)}
                            />
                        </div>

                        <div className="study-planner-field full-width">
                            <label>Topics to Study</label>

                            <textarea
                                rows="4"
                                placeholder="Enter topics separated by commas..."
                                value={topics}
                                onChange={(e) => setTopics(e.target.value)}
                            />
                        </div>

                        <div className="study-planner-field">
                            <label>Daily Available Study Hours</label>

                            <select
                                value={hoursPerDay}
                                onChange={(e) =>
                                    setHoursPerDay(Number(e.target.value))
                                }
                            >
                                <option value={1}>1 Hour</option>
                                <option value={2}>2 Hours</option>
                                <option value={3}>3 Hours</option>
                                <option value={4}>4 Hours</option>
                                <option value={5}>5 Hours</option>
                                <option value={6}>6 Hours</option>
                                <option value={8}>8 Hours</option>
                            </select>
                        </div>

                    </div>

                    {error && (
                        <div className="study-planner-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="study-planner-generate-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <RefreshCw className="study-spin" size={18} />
                                Creating Study Plan...
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Generate Study Plan
                            </>
                        )}
                    </button>

                </form>

            </div>

            {/* Generated Plan */}

            {studyPlan && (

                <div className="study-planner-results">

                    <div className="study-planner-result-header">

                        <div>
                            <span className="study-planner-tag">
                                <CheckCircle size={15} />
                                YOUR PERSONALIZED PLAN
                            </span>

                            <h2>{studyPlan.planTitle || "Your Study Plan"}</h2>

                            <p>
                                {studyPlan.totalDays || studyPlan.dailyPlan.length}
                                {" "}days of preparation
                            </p>
                        </div>

                        <div className="study-progress-circle">
                            {progress}%
                        </div>

                    </div>

                    <div className="study-progress-track">
                        <div style={{ width: `${progress}%` }} />
                    </div>

                    <p className="study-progress-text">
                        {completedCount} of {totalTasks} tasks completed
                    </p>

                    {studyPlan.dailyPlan.map((day, dayIndex) => (

                        <div className="study-day-card" key={dayIndex}>

                            <div className="study-day-heading">

                                <div className="study-day-number">
                                    Day {day.day || dayIndex + 1}
                                </div>

                                <div className="study-day-info">
                                    <h3>{day.topic}</h3>

                                    <span>
                                        <CalendarDays size={14} />
                                        {day.date || "Scheduled study day"}
                                    </span>
                                </div>

                                <div className="study-day-duration">
                                    <Clock size={15} />
                                    {day.duration}
                                </div>

                            </div>

                            <div className="study-day-tasks">

                                {day.tasks?.map((task, taskIndex) => {

                                    const taskId = `${dayIndex}-${taskIndex}`;
                                    const completed = !!completedTasks[taskId];

                                    return (
                                        <button
                                            type="button"
                                            key={taskIndex}
                                            className={`study-task ${completed ? "completed" : ""}`}
                                            onClick={() =>
                                                toggleTask(dayIndex, taskIndex)
                                            }
                                        >
                                            {completed ? (
                                                <CheckCircle size={19} />
                                            ) : (
                                                <Circle size={19} />
                                            )}

                                            <span>{task}</span>
                                        </button>
                                    );
                                })}

                            </div>

                            <div className="study-day-goal">
                                <BookOpen size={16} />
                                <strong>Daily Goal:</strong>
                                {day.goal}
                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default StudyPlanner;
