
import {
    MessageCircle,
    NotebookPen,
    Brain,
    Layers,
    ArrowRight,
    Sparkles,
    Clock,
    BookOpen,
    CalendarDays
} from "lucide-react";

import { useEffect, useState } from "react";
import axios from "axios";
import StudyTimer from "./StudyTimer";
import "./StudyTimer.css";
import "../App.css";

const features = [
    {
        title: "AI Chat",
        description: "Ask questions and learn with AI.",
        icon: MessageCircle,
        color: "purple"
    },
    {
        title: "Notes Generator",
        description: "Create smart study notes instantly.",
        icon: NotebookPen,
        color: "blue"
    },
    {
        title: "Quiz Generator",
        description: "Test your knowledge with AI quizzes.",
        icon: Brain,
        color: "orange"
    },
    {
        title: "Flashcards",
        description: "Remember concepts with flashcards.",
        icon: Layers,
        color: "green"
    }
];

function Dashboard({ setActivePage }) {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            const token = localStorage.getItem("smartstudyToken");

            const response = await axios.get(
                "http://localhost:5000/api/progress",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDashboard(response.data.dashboard);
            setError("");
        } catch (err) {
            console.error("Dashboard Error:", err);
            setError("Unable to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();

        const handleFocus = () => fetchDashboard();

        window.addEventListener("focus", handleFocus);

        return () => {
            window.removeEventListener("focus", handleFocus);
        };
    }, []);

    const weeklyActivity = dashboard?.studyActivity || [];

    const maxActivity = Math.max(
        ...weeklyActivity.map((day) => day.count || 0),
        1
    );

    const getDayName = (dateString) => {
        return new Date(`${dateString}T00:00:00`)
            .toLocaleDateString("en-US", { weekday: "short" });
    };

    const formatStudyTime = () => {
        const seconds = dashboard?.studyTimeSeconds ?? 0;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        return `${hours}h ${minutes}m`;
    };

    return (
        <div className="dashboard-content">

            {/* Welcome Section */}
            <div className="welcome-section">
                <div>
                    <span className="welcome-tag">
                        <Sparkles size={15} />
                        YOUR PERSONAL AI STUDY SPACE
                    </span>

                    <h1>Welcome back, Student! 👋</h1>

                    <p>
                        Ready to learn something new today?
                        Let's make studying smarter.
                    </p>
                </div>

                <div className="welcome-icon">
                    <GraduationCapFallback />
                </div>
            </div>

            {/* Study Timer */}
            <StudyTimer onStop={fetchDashboard} />

            {/* Statistics */}
            <div className="stats-grid">

                <div className="stat-card">
                    <div className="stat-icon purple"><BookOpen /></div>
                    <span>Total Study Sessions</span>
                    <h2>{loading ? "..." : dashboard?.totalStudySessions ?? 0}</h2>
                    <small>All saved learning activities</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon blue"><NotebookPen /></div>
                    <span>Notes Created</span>
                    <h2>{loading ? "..." : dashboard?.totalNotes ?? 0}</h2>
                    <small>Your saved study notes</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon orange"><Brain /></div>
                    <span>Quizzes Created</span>
                    <h2>{loading ? "..." : dashboard?.totalQuizzes ?? 0}</h2>
                    <small>AI generated quizzes</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon green"><Clock /></div>
                    <span>Study Time</span>
                    <h2>{loading ? "..." : formatStudyTime()}</h2>
                    <small>Recorded study duration</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon purple"><MessageCircle /></div>
                    <span>AI Chats</span>
                    <h2>{loading ? "..." : dashboard?.totalChats ?? 0}</h2>
                    <small>Saved conversations</small>
                </div>

                <div className="stat-card">
                    <div className="stat-icon green"><Layers /></div>
                    <span>Flashcards Created</span>
                    <h2>{loading ? "..." : dashboard?.totalFlashcards ?? 0}</h2>
                    <small>Your saved flashcard sets</small>
                </div>

            </div>

            {/* Weekly Activity Chart */}
            <div className="weekly-activity-section">

                <div className="section-heading">
                    <div>
                        <h2>
                            <CalendarDays size={22} />
                            Weekly Study Activity
                        </h2>
                        <p>Your learning activity over the last 7 days.</p>
                    </div>
                </div>

                {loading ? (
                    <p>Loading weekly activity...</p>
                ) : (
                    <div className="weekly-chart">

                        {weeklyActivity.map((day) => {
                            const count = day.count || 0;
                            const height = count > 0
                                ? Math.max((count / maxActivity) * 100, 8)
                                : 0;

                            return (
                                <div className="weekly-chart-column" key={day.date}>

                                    <span className="weekly-chart-count">
                                        {count}
                                    </span>

                                    <div className="weekly-chart-bar-area">
                                        <div
                                            className="weekly-chart-bar"
                                            style={{ height: `${height}%` }}
                                            title={`${count} activities`}
                                        />
                                    </div>

                                    <span className="weekly-chart-day">
                                        {getDayName(day.date)}
                                    </span>

                                </div>
                            );
                        })}

                        {weeklyActivity.length === 0 && (
                            <p>No weekly activity data available.</p>
                        )}

                    </div>
                )}
            </div>

            {/* AI Study Tools */}
            <div className="section-heading">
                <div>
                    <h2>AI Study Tools</h2>
                    <p>Choose a tool to start learning.</p>
                </div>
            </div>

            <div className="features-grid">

                {features.map((feature) => {
                    const Icon = feature.icon;

                    return (
                        <div className="feature-card" key={feature.title}>

                            <div className={`feature-icon ${feature.color}`}>
                                <Icon size={24} />
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>

                            <button
                                onClick={() => setActivePage(feature.title)}
                            >
                                Get Started
                                <ArrowRight size={16} />
                            </button>

                        </div>
                    );
                })}

            </div>

            {/* Recent Activity */}
            <div className="activity-section">

                <div className="section-heading">
                    <div>
                        <h2>Recent Activity</h2>
                        <p>Your latest learning activities.</p>
                    </div>
                </div>

                {loading ? (
                    <p>Loading activities...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : dashboard?.recentActivity?.length > 0 ? (
                    <div className="recent-activity-list">
                        {dashboard.recentActivity.map((activity) => (
                            <div className="activity-item" key={activity.id}>

                                <div className="activity-icon">
                                    <BookOpen size={20} />
                                </div>

                                <div>
                                    <h3>{activity.title}</h3>
                                    <p>
                                        {activity.type} •{" "}
                                        {new Date(activity.createdAt).toLocaleString()}
                                    </p>
                                </div>

                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-activity">
                        <Clock size={27} />
                        <h3>No activities yet</h3>
                        <p>
                            Start using SmartStudy AI to see your activity here.
                        </p>
                    </div>
                )}

            </div>

        </div>
    );
}

function GraduationCapFallback() {
    return <BookOpen size={65} />;
}

export default Dashboard;
