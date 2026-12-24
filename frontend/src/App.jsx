
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import NotesGenerator from "./components/NotesGenerator";
import QuizGenerator from "./components/QuizGenerator";
import { sendMessage } from "./services/aiService";
import Summarizer from "./components/Summarizer";
import Flashcards from "./components/Flashcards";
import StudyPlanner from "./components/StudyPlanner";
import Settings from "./components/Settings";
import Profile from "./components/Profile";
import HistoryPage from "./components/History";
import Home from "./components/Home";
import { saveStudyHistory } from "./services/historyService";
import {
    Sparkles,
    Menu,
    ArrowLeft
} from "lucide-react";

import "./App.css";

function App() {

    const [activePage, setActivePage] = useState("Dashboard");
    const [messages, setMessages] = useState([
        {
            role: "ai",
            text: "Hello! I am SmartStudy AI. What would you like to learn today?"
        }
    ]);

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    
const handleSend = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages(prev => [
        ...prev,
        { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
        const data = await sendMessage(userMessage);

        const aiReply = data.response || data.reply || "No response received.";

        setMessages(prev => [
            ...prev,
            { role: "ai", text: aiReply }
        ]);

        // Automatically save chat in MongoDB
        try {
            await saveStudyHistory(
                userMessage.slice(0, 60),
                "chat",
                {
                    question: userMessage,
                    answer: aiReply
                }
            );

            console.log("Chat history saved successfully.");
        } catch (historyError) {
            console.error("History save error:", historyError);
        }

    } catch (error) {
        console.error("Chat error:", error);

        setMessages(prev => [
            ...prev,
            {
                role: "ai",
                text: "Unable to generate response. Please check your backend and API key."
            }
        ]);

    } finally {
        setLoading(false);
    }
};

    const renderPage = () => {

        switch (activePage) {

            case "Dashboard":
                return <Dashboard setActivePage={setActivePage} />;


            case "AI Chat":
                return (
                    <div className="chat-page">

                        <div className="chat-page-heading">
                            <div>
                                <h1>AI Study Assistant</h1>
                                <p>Ask anything. Learn everything.</p>
                            </div>

                            <Sparkles size={30} />
                        </div>

                        <div className="chat-messages">

                            {messages.map((msg, index) => (
                                <ChatMessage
                                    key={index}
                                    message={msg}
                                />
                            ))}

                            {loading && (
                                <p className="typing">
                                    SmartStudy AI is thinking...
                                </p>
                            )}

                        </div>

                        <ChatInput
                            message={message}
                            setMessage={setMessage}
                            handleSend={handleSend}
                            loading={loading}
                        />

                    </div>
                );


            case "Notes Generator":
                return <NotesGenerator />;

            case "Quiz Generator":
                return <QuizGenerator />;

            case "Summarizer":
                return <Summarizer />;

            case "Flashcards":
                return <Flashcards />;

            case "Study Planner":
                return <StudyPlanner />;

            case "Settings":
                return <Settings />;

            case "Profile":
                return <Profile />;

            case "History":
                return <HistoryPage />;


            default:
                return (
                    <div className="coming-soon">
                        <div className="coming-icon">
                            <Sparkles size={35} />
                        </div>

                        <h1>{activePage}</h1>

                        <p>
                            This feature will be developed in
                            our next development phase.
                        </p>

                        <button
                            onClick={() => setActivePage("Dashboard")}
                        >
                            <ArrowLeft size={17} />
                            Back to Dashboard
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="app-layout">

            {mobileMenu && (
                <div
                    className="mobile-overlay"
                    onClick={() => setMobileMenu(false)}
                />
            )}

            <div className={mobileMenu ? "sidebar-wrapper open" : "sidebar-wrapper"}>
                <Sidebar
                    activePage={activePage}
                    setActivePage={(page) => {
                        setActivePage(page);
                        setMobileMenu(false);
                    }}
                />
            </div>

            <main className="main-content">

                <header className="top-header">

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenu(!mobileMenu)}
                    >
                        <Menu size={23} />
                    </button>

                    <div>
                        <span className="header-label">
                            SmartStudy AI / {activePage}
                        </span>
                    </div>

                    <div className="header-profile">
                        <div className="profile-avatar">S</div>
                        <span>Student</span>
                    </div>

                </header>

                <div className="page-container">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}

export default App;
