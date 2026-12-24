
import { useEffect, useState } from "react";
import {
    MessageSquare,
    FileText,
    ClipboardList,
    BookOpen,
    Layers,
    Trash2,
    Clock,
    Search,
    X
} from "lucide-react";

import {
    getStudyHistory,
    deleteStudyHistory
} from "../services/historyService";

import "./History.css";

function History() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchText, setSearchText] = useState("");
    const [selectedType, setSelectedType] = useState("all");
    const [selectedItem, setSelectedItem] = useState(null);

    const loadHistory = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getStudyHistory();
            setHistory(data || []);
        } catch (err) {
            setError(err.message || "Unable to load history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this history?"
        );

        if (!confirmDelete) return;

        try {
            await deleteStudyHistory(id);

            
setHistory((previous) =>
    previous.filter(
        (item) => String(item._id || item.id) !== String(id)
    )
);

if (String(selectedItem?._id || selectedItem?.id) === String(id)) {
    setSelectedItem(null);
}

        } catch (err) {
            alert(err.message || "Unable to delete history.");
        }
    };

    const getTypeIcon = (type) => {
        const icons = {
            chat: MessageSquare,
            notes: FileText,
            quiz: ClipboardList,
            summary: BookOpen,
            flashcards: Layers
        };

        return icons[type] || FileText;
    };

    
const filteredHistory = history.filter((item) => {
    const matchesSearch = (item.title || "")
        .toLowerCase()
        .includes(searchText.toLowerCase());

    const matchesType =
        selectedType === "all" || item.type === selectedType;

    return matchesSearch && matchesType;
});


    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const formatContent = (item) => {
        const content = item.content;

        if (!content || typeof content !== "object") {
            return <p>{String(content || "No content available.")}</p>;
        }

        switch (item.type) {
            case "chat":
                return (
                    <div className="history-detail">
                        <h3>Question</h3>
                        <p>{content.question}</p>

                        <h3>AI Answer</h3>
                        <p>{content.answer}</p>
                    </div>
                );

            case "notes":
                return (
                    <div className="history-detail">
                        <p><strong>Subject:</strong> {content.subject}</p>
                        <p><strong>Topic:</strong> {content.topic}</p>
                        <h3>Generated Notes</h3>
                        <p>{content.notes}</p>
                    </div>
                );


            case "quiz": {
                const questions = Array.isArray(content.questions)
                    ? content.questions
                    : [];

                return (
                    <div className="history-detail">
                        <p><strong>Subject:</strong> {content.subject || "N/A"}</p>
                        <p><strong>Topic:</strong> {content.topic || "N/A"}</p>

                        <h3>Questions</h3>

                        {questions.length > 0 ? (
                            questions.map((question, index) => {
                                const options = Array.isArray(question.options)
                                    ? question.options
                                    : [];

                                return (
                                    <div className="history-question" key={index}>
                                        <h4>
                                            {index + 1}. {question.question || "Question"}
                                        </h4>

                                        {options.length > 0 ? (
                                            options.map((option, optionIndex) => (
                                                <p key={optionIndex}>
                                                    {String.fromCharCode(65 + optionIndex)}.{" "}
                                                    {typeof option === "object" && option !== null
                                                        ? option.text || option.label || JSON.stringify(option)
                                                        : String(option)}
                                                </p>
                                            ))
                                        ) : (
                                            <p>No options available.</p>
                                        )}

                                        <p>
                                            <strong>Correct Answer:</strong>{" "}
                                            {String(
                                                question.correctAnswer ??
                                                question.answer ??
                                                "Not available"
                                            )}
                                        </p>

                                        {question.explanation && (
                                            <p>
                                                <strong>Explanation:</strong>{" "}
                                                {String(question.explanation)}
                                            </p>
                                        )}
                                    </div>
                                );
                            })
                        ) : (
                            <p>No questions available.</p>
                        )}
                    </div>
                );
            }


            case "summary":
                return (
                    <div className="history-detail">
                        <h3>Original Text</h3>
                        <p>{content.originalText}</p>

                        <h3>Generated Summary</h3>
                        <p>{content.summary}</p>
                    </div>
                );

            case "flashcards":
                return (
                    <div className="history-detail">
                        <p><strong>Subject:</strong> {content.subject}</p>
                        <p><strong>Topic:</strong> {content.topic}</p>

                        <h3>Flashcards</h3>

                        {content.flashcards?.map((card, index) => (
                            <div className="history-question" key={index}>
                                <h4>Card {index + 1}</h4>
                                <p><strong>Question:</strong> {card.question}</p>
                                <p><strong>Answer:</strong> {card.answer}</p>
                            </div>
                        ))}
                    </div>
                );

            default:
                return <pre>{JSON.stringify(content, null, 2)}</pre>;
        }
    };

    return (
        <div className="history-page">
            <div className="history-header">
                <div>
                    <h1>Study History</h1>
                    <p>View and manage your previous AI learning activities.</p>
                </div>

                <div className="history-total">
                    <Clock size={18} />
                    <span>{history.length} Activities</span>
                </div>
            </div>

            <div className="history-toolbar">
                <div className="history-search">
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search your history..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                >
                    <option value="all">All Activities</option>
                    <option value="chat">Chat</option>
                    <option value="notes">Notes</option>
                    <option value="quiz">Quiz</option>
                    <option value="summary">Summary</option>
                    <option value="flashcards">Flashcards</option>
                </select>
            </div>

            {loading ? (
                <div className="history-message">
                    Loading your study history...
                </div>
            ) : error ? (
                <div className="history-message history-error">
                    {error}
                    <button onClick={loadHistory}>Try Again</button>
                </div>
            ) : filteredHistory.length === 0 ? (
                <div className="history-empty">
                    <Clock size={42} />
                    <h3>No history found</h3>
                    <p>
                        Your saved study activities will appear here.
                    </p>
                </div>
            ) : (
                <div className="history-list">
                    {filteredHistory.map((item) => {
                        const TypeIcon = getTypeIcon(item.type);

                        return (
                            <div className="history-card" key={item._id}>
                                <div className="history-card-icon">
                                    <TypeIcon size={22} />
                                </div>

                                <div
                                    className="history-card-info"
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <h3>{item.title}</h3>

                                    <div className="history-card-meta">
                                        <span className="history-type">
                                            {item.type}
                                        </span>

                                        <span>
                                            <Clock size={13} />
                                            {formatDate(item.createdAt)}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    className="history-delete"
                                    title="Delete history"
                                    onClick={() => handleDelete(item._id)}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            {selectedItem && (
                <div
                    className="history-modal-overlay"
                    onClick={() => setSelectedItem(null)}
                >
                    <div
                        className="history-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="history-modal-header">
                            <div>
                                <span className="history-type">
                                    {selectedItem.type}
                                </span>
                                <h2>{selectedItem.title}</h2>
                            </div>

                            <button
                                onClick={() => setSelectedItem(null)}
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <div className="history-content">
                            {formatContent(selectedItem)}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default History;
