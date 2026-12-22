
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    BookOpen,
    Brain,
    FileText,
    ClipboardList,
    Layers,
    CalendarDays,
    ArrowRight,
    Sparkles,
    CheckCircle2,
    Menu,
    X,
    Play,
    TrendingUp,
    Clock3,
    Target,
    GraduationCap,
    Github,
    Linkedin,
    Mail,
    Zap
} from "lucide-react";

import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const features = [
        {
            icon: Brain,
            title: "AI Study Assistant",
            desc: "Get instant answers, understand complex topics and learn with your personal AI tutor.",
            color: "purple"
        },
        {
            icon: FileText,
            title: "Smart Notes",
            desc: "Generate clear, structured and easy-to-understand study notes in seconds.",
            color: "blue"
        },
        {
            icon: ClipboardList,
            title: "Quiz Generator",
            desc: "Test your knowledge with AI-generated quizzes and improve your understanding.",
            color: "orange"
        },
        {
            icon: Layers,
            title: "Flashcards",
            desc: "Remember important concepts with interactive flashcards and active recall.",
            color: "pink"
        },
        {
            icon: BookOpen,
            title: "AI Summarizer",
            desc: "Turn lengthy study materials into short, simple and meaningful summaries.",
            color: "green"
        },
        {
            icon: CalendarDays,
            title: "Study Planner",
            desc: "Organize your tasks, build study routines and stay on track with your goals.",
            color: "indigo"
        }
    ];

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="home-page">

            {/* Navbar */}
            <header className="home-header">
                <nav className="home-navbar">

                    <Link to="/" className="home-logo" onClick={closeMenu}>
                        <div className="logo-icon">
                            <BookOpen size={23} />
                        </div>
                        <span>SmartStudy <b>AI</b></span>
                    </Link>

                    <div className={`home-nav-links ${menuOpen ? "active" : ""}`}>
                        <a href="#home" onClick={closeMenu}>Home</a>
                        <a href="#features" onClick={closeMenu}>Features</a>
                        <a href="#preview" onClick={closeMenu}>Preview</a>
                        <a href="#about" onClick={closeMenu}>About</a>

                        <div className="mobile-nav-actions">
                            <button onClick={() => {
                                closeMenu();
                                navigate("/login");
                            }}>
                                Login
                            </button>
                            <button onClick={() => {
                                closeMenu();
                                navigate("/signup");
                            }}>
                                Sign Up <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="navbar-actions">
                        <button
                            className="nav-login-btn"
                            onClick={() => navigate("/login")}
                        >
                            Login
                        </button>

                        <button
                            className="nav-signup-btn"
                            onClick={() => navigate("/signup")}
                        >
                            Get Started <ArrowRight size={16} />
                        </button>
                    </div>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>

                </nav>
            </header>

            <main>

                {/* Hero Section */}
                <section className="hero-section" id="home">

                    <div className="hero-bg-shape hero-shape-one"></div>
                    <div className="hero-bg-shape hero-shape-two"></div>

                    <div className="hero-container">

                        <div className="hero-content">

                            <div className="hero-badge">
                                <Sparkles size={15} />
                                <span>Your Personal AI Learning Partner</span>
                            </div>

                            <h1>
                                Study Smarter.
                                <br />
                                Learn <span>Faster.</span>
                                <br />
                                Achieve More.
                            </h1>

                            <p className="hero-description">
                                Transform the way you learn with AI-powered study
                                tools. Create notes, practice quizzes, summarize
                                content and organize your learning — all in one place.
                            </p>

                            <div className="hero-buttons">
                                <button
                                    className="primary-btn"
                                    onClick={() => navigate("/signup")}
                                >
                                    Start Learning Free
                                    <ArrowRight size={19} />
                                </button>

                                <button
                                    className="secondary-btn"
                                    onClick={() => document.getElementById("features")?.scrollIntoView({
                                        behavior: "smooth"
                                    })}
                                >
                                    <Play size={16} />
                                    Explore Features
                                </button>
                            </div>

                            <div className="hero-points">
                                <span>
                                    <CheckCircle2 size={17} />
                                    AI-Powered Learning
                                </span>
                                <span>
                                    <CheckCircle2 size={17} />
                                    Student Friendly
                                </span>
                                <span>
                                    <CheckCircle2 size={17} />
                                    Learn at Your Pace
                                </span>
                            </div>

                        </div>

                        {/* Hero Dashboard Preview */}
                        <div className="hero-visual">

                            <div className="hero-glow"></div>

                            <div className="floating-badge floating-badge-top">
                                <span className="floating-badge-icon">
                                    <Zap size={17} />
                                </span>
                                <div>
                                    <b>AI Powered</b>
                                    <small>Smart learning tools</small>
                                </div>
                            </div>

                            <div className="dashboard-preview">

                                <div className="preview-header">
                                    <div className="preview-brand">
                                        <div className="preview-logo">
                                            <BookOpen size={17} />
                                        </div>
                                        <b>SmartStudy AI</b>
                                    </div>
                                    <span className="preview-status">
                                        <i></i> Online
                                    </span>
                                </div>

                                <div className="preview-welcome">
                                    <span>YOUR LEARNING SPACE</span>
                                    <h3>Hello, Student! 👋</h3>
                                    <p>What would you like to learn today?</p>
                                </div>

                                <div className="preview-stats">
                                    <div className="preview-stat">
                                        <div className="stat-icon purple-stat">
                                            <BookOpen size={17} />
                                        </div>
                                        <div>
                                            <b>12</b>
                                            <small>Study Sessions</small>
                                        </div>
                                    </div>

                                    <div className="preview-stat">
                                        <div className="stat-icon green-stat">
                                            <Target size={17} />
                                        </div>
                                        <div>
                                            <b>85%</b>
                                            <small>Weekly Goal</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="preview-section-title">
                                    <b>AI Learning Tools</b>
                                    <span>Explore all</span>
                                </div>

                                <div className="preview-tool">
                                    <div className="tool-icon tool-purple">
                                        <Brain size={19} />
                                    </div>
                                    <div>
                                        <b>AI Study Assistant</b>
                                        <small>Ask anything, learn everything</small>
                                    </div>
                                    <ArrowRight size={16} />
                                </div>

                                <div className="preview-tool">
                                    <div className="tool-icon tool-blue">
                                        <FileText size={19} />
                                    </div>
                                    <div>
                                        <b>Generate Notes</b>
                                        <small>Create notes in seconds</small>
                                    </div>
                                    <ArrowRight size={16} />
                                </div>

                                <div className="preview-tool">
                                    <div className="tool-icon tool-orange">
                                        <ClipboardList size={19} />
                                    </div>
                                    <div>
                                        <b>Practice Quiz</b>
                                        <small>Test your knowledge</small>
                                    </div>
                                    <ArrowRight size={16} />
                                </div>

                                <div className="preview-progress">
                                    <div>
                                        <span>Weekly learning goal</span>
                                        <b>85%</b>
                                    </div>
                                    <div className="progress-track">
                                        <span></span>
                                    </div>
                                </div>

                            </div>

                            <div className="floating-badge floating-badge-bottom">
                                <div className="floating-avatar">
                                    <GraduationCap size={20} />
                                </div>
                                <div>
                                    <b>Learn Better Every Day</b>
                                    <small>Your progress matters!</small>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="hero-bottom-line"></div>
                </section>

                {/* Features Section */}
                <section className="features-section" id="features">

                    <div className="section-heading">
                        <span className="section-eyebrow">POWERFUL AI FEATURES</span>
                        <h2>
                            Everything You Need to
                            <span> Learn Better</span>
                        </h2>
                        <p>
                            One smart platform with all the tools you need
                            to make your study journey easier and more productive.
                        </p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <article
                                    className="feature-card"
                                    key={feature.title}
                                    style={{ "--card-index": index }}
                                >
                                    <div className={`feature-icon ${feature.color}`}>
                                        <Icon size={25} />
                                    </div>

                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>

                                    <div className="feature-card-bottom">
                                        <span>Explore feature</span>
                                        <ArrowRight size={17} />
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                </section>

                {/* Dashboard Preview Section */}
                <section className="preview-section" id="preview">

                    <div className="preview-section-content">
                        <span className="section-eyebrow">YOUR SMART WORKSPACE</span>

                        <h2>
                            Your Entire Study World,
                            <span> In One Dashboard.</span>
                        </h2>

                        <p>
                            Stay organized and focused with a simple dashboard
                            that brings your AI learning tools together.
                            Spend less time organizing and more time learning.
                        </p>

                        <div className="preview-benefits">
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Access all your AI study tools in one place</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Keep your study activities organized</span>
                            </div>
                            <div>
                                <CheckCircle2 size={19} />
                                <span>Build consistent learning habits</span>
                            </div>
                        </div>

                        <button
                            className="primary-btn"
                            onClick={() => navigate("/signup")}
                        >
                            Explore Your Dashboard
                            <ArrowRight size={18} />
                        </button>
                    </div>

                    <div className="preview-analytics">

                        <div className="analytics-top">
                            <div>
                                <small>YOUR OVERVIEW</small>
                                <h3>Learning Progress</h3>
                            </div>
                            <div className="analytics-top-icon">
                                <TrendingUp size={21} />
                            </div>
                        </div>

                        <div className="analytics-cards">
                            <div className="analytics-card">
                                <div className="analytics-card-icon purple-stat">
                                    <BookOpen size={19} />
                                </div>
                                <span>Study Sessions</span>
                                <b>12</b>
                                <small>This week</small>
                            </div>

                            <div className="analytics-card">
                                <div className="analytics-card-icon blue-stat">
                                    <Clock3 size={19} />
                                </div>
                                <span>Study Time</span>
                                <b>8.5 hrs</b>
                                <small>This week</small>
                            </div>
                        </div>

                        <div className="analytics-goal">
                            <div className="goal-heading">
                                <div>
                                    <b>Weekly Study Goal</b>
                                    <small>Keep up the great work!</small>
                                </div>
                                <strong>85%</strong>
                            </div>

                            <div className="goal-track">
                                <span></span>
                            </div>
                        </div>

                        <div className="analytics-activity">
                            <b>Recent Learning Activity</b>

                            <div className="activity-row">
                                <div className="activity-icon activity-purple">
                                    <Brain size={17} />
                                </div>
                                <div>
                                    <b>AI Study Session</b>
                                    <small>Concept learning</small>
                                </div>
                                <span>Today</span>
                            </div>

                            <div className="activity-row">
                                <div className="activity-icon activity-blue">
                                    <FileText size={17} />
                                </div>
                                <div>
                                    <b>Notes Generated</b>
                                    <small>Study materials</small>
                                </div>
                                <span>Today</span>
                            </div>

                            <div className="activity-row">
                                <div className="activity-icon activity-orange">
                                    <ClipboardList size={17} />
                                </div>
                                <div>
                                    <b>Quiz Practice</b>
                                    <small>Knowledge check</small>
                                </div>
                                <span>Yesterday</span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* About Section */}
                <section className="about-section" id="about">

                    <div className="about-illustration">
                        <div className="about-illustration-circle">
                            <Brain size={90} />
                        </div>
                        <div className="about-sparkle sparkle-one">
                            <Sparkles size={25} />
                        </div>
                        <div className="about-sparkle sparkle-two">
                            <Zap size={22} />
                        </div>
                        <div className="about-mini-card">
                            <GraduationCap size={21} />
                            <b>Keep Growing!</b>
                        </div>
                    </div>

                    <div className="about-content">
                        <span className="section-eyebrow">WHY SMARTSTUDY AI?</span>
                        <h2>
                            Make Every Study
                            <span> Session Count.</span>
                        </h2>

                        <p>
                            SmartStudy AI combines artificial intelligence
                            with modern learning tools to help students
                            understand concepts, save time and achieve
                            their academic goals.
                        </p>

                        <p>
                            Whether you are preparing for exams, learning
                            something new or organizing your daily studies,
                            SmartStudy AI is here to support your journey.
                        </p>

                        <button
                            className="primary-btn"
                            onClick={() => navigate("/signup")}
                        >
                            Start Your Journey
                            <ArrowRight size={18} />
                        </button>
                    </div>

                </section>

                {/* CTA Section */}
                <section className="cta-section">
                    <div className="cta-decoration cta-decoration-one"></div>
                    <div className="cta-decoration cta-decoration-two"></div>

                    <div className="cta-content">
                        <div className="cta-icon">
                            <Sparkles size={25} />
                        </div>

                        <span>YOUR SMARTER FUTURE STARTS HERE</span>
                        <h2>Ready to Transform Your Learning?</h2>
                        <p>
                            Join SmartStudy AI and make your learning
                            experience smarter, simpler and more effective.
                        </p>

                        <button onClick={() => navigate("/signup")}>
                            Create Your Free Account
                            <ArrowRight size={19} />
                        </button>

                        <small>No complicated setup. Just smarter learning.</small>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="home-footer">

                <div className="footer-main">

                    <div className="footer-brand">
                        <Link to="/" className="home-logo">
                            <div className="logo-icon">
                                <BookOpen size={22} />
                            </div>
                            <span>SmartStudy <b>AI</b></span>
                        </Link>

                        <p>
                            Your personal AI learning partner.
                            Learn smarter, stay organized and achieve more.
                        </p>

                        <div className="footer-socials">
                            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                                <Github size={18} />
                            </a>
                            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <Linkedin size={18} />
                            </a>
                            <a href="mailto:hello@smartstudyai.com" aria-label="Email">
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Explore</h4>
                        <a href="#home">Home</a>
                        <a href="#features">Features</a>
                        <a href="#preview">Dashboard Preview</a>
                        <a href="#about">About Us</a>
                    </div>

                    <div className="footer-links">
                        <h4>AI Tools</h4>
                        <a href="#features">AI Assistant</a>
                        <a href="#features">Smart Notes</a>
                        <a href="#features">Quiz Generator</a>
                        <a href="#features">Flashcards</a>
                    </div>

                    <div className="footer-links">
                        <h4>Get Started</h4>
                        <button onClick={() => navigate("/login")}>Login</button>
                        <button onClick={() => navigate("/signup")}>Create Account</button>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} SmartStudy AI. All rights reserved.</p>
                    <p>Made for learners <span>♥</span></p>
                </div>

            </footer>

        </div>
    );
}

export default Home;
