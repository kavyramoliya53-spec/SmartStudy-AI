
import { useState } from "react";
import {
    Sparkles,
    Layers,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    RefreshCw,
    BookOpen,
    CheckCircle
} from "lucide-react";
import { saveStudyHistory } from "../services/historyService";
import { generateFlashcards } from "../services/aiService";

function Flashcards() {

    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [difficulty, setDifficulty] = useState("Medium");
    const [cardCount, setCardCount] = useState(5);

    const [cards, setCards] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async (e) => {
        e.preventDefault();

        if (!subject.trim() || !topic.trim()) {
            setError("Please enter subject and topic.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setCards([]);
            setCurrentIndex(0);
            setIsFlipped(false);

            const result = await generateFlashcards({
                subject,
                topic,
                difficulty,
                cardCount: Number(cardCount)
            });

            if (!result.success || !Array.isArray(result.flashcards)) {
                throw new Error("Invalid flashcards response.");
            }

            setCards(result.flashcards);

            // Automatically save flashcards in MongoDB History
            try {
                await saveStudyHistory(
                    `${subject} - ${topic}`,
                    "flashcards",
                    {
                        subject,
                        topic,
                        difficulty,
                        cardCount: Number(cardCount),
                        flashcards: result.flashcards
                    }
                );

                console.log("Flashcards history saved successfully.");

            } catch (historyError) {
                console.error("Flashcards history save error:", historyError);
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to generate flashcards."
            );
        } finally {
            setLoading(false);
        }
    };

    const nextCard = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
        }
    };

    const previousCard = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false);
        }
    };

    const resetCards = () => {
        setCurrentIndex(0);
        setIsFlipped(false);
    };

    const currentCard = cards[currentIndex];

    return (
        <div className="flashcards-page">

            <div className="flashcards-header">
                <div>
                    <span className="flashcards-tag">
                        <Sparkles size={15} />
                        AI POWERED LEARNING
                    </span>

                    <h1>AI Flashcards</h1>

                    <p>
                        Learn smarter with AI-generated question
                        and answer flashcards.
                    </p>
                </div>

                <div className="flashcards-header-icon">
                    <Layers size={38} />
                </div>
            </div>

            <div className="flashcards-generator">

                <div className="flashcards-section-title">
                    <BookOpen size={21} />
                    <h2>Create Flashcards</h2>
                </div>

                <form onSubmit={handleGenerate}>

                    <div className="flashcards-form-grid">

                        <div className="flashcards-field">
                            <label>Subject</label>

                            <input
                                type="text"
                                placeholder="e.g. Computer Science"
                                value={subject}
                                onChange={(e) =>
                                    setSubject(e.target.value)
                                }
                            />
                        </div>

                        <div className="flashcards-field">
                            <label>Topic</label>

                            <input
                                type="text"
                                placeholder="e.g. Operating System"
                                value={topic}
                                onChange={(e) =>
                                    setTopic(e.target.value)
                                }
                            />
                        </div>

                        <div className="flashcards-field">
                            <label>Difficulty</label>

                            <select
                                value={difficulty}
                                onChange={(e) =>
                                    setDifficulty(e.target.value)
                                }
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div className="flashcards-field">
                            <label>Number of Cards</label>

                            <select
                                value={cardCount}
                                onChange={(e) =>
                                    setCardCount(Number(e.target.value))
                                }
                            >
                                <option value={5}>5 Cards</option>
                                <option value={10}>10 Cards</option>
                                <option value={15}>15 Cards</option>
                            </select>
                        </div>

                    </div>

                    {error && (
                        <div className="flashcards-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="flashcards-generate-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <RefreshCw className="flashcards-spin" size={18} />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Generate Flashcards
                            </>
                        )}
                    </button>

                </form>
            </div>

            {cards.length > 0 && currentCard && (

                <div className="flashcards-result">

                    <div className="flashcards-result-header">
                        <div>
                            <h2>Your Flashcards</h2>
                            <p>{subject} · {topic}</p>
                        </div>

                        <span className="flashcards-count">
                            {currentIndex + 1} / {cards.length}
                        </span>
                    </div>

                    <div className="flashcards-progress">
                        <div
                            style={{
                                width: `${((currentIndex + 1) / cards.length) * 100}%`
                            }}
                        />
                    </div>

                    <p className="flashcards-instruction">
                        Click on the card to reveal the answer.
                    </p>

                    <div
                        className="flashcard-scene"
                        onClick={() => setIsFlipped(!isFlipped)}
                    >
                        <div className={`flashcard-inner ${isFlipped ? "flipped" : ""}`}>

                            <div className="flashcard-face flashcard-front">

                                <span className="flashcard-label">
                                    QUESTION
                                </span>

                                <h3>{currentCard.question}</h3>

                                <div className="flashcard-flip-hint">
                                    <RotateCcw size={17} />
                                    Click to reveal answer
                                </div>

                            </div>

                            <div className="flashcard-face flashcard-back">

                                <span className="flashcard-label">
                                    <CheckCircle size={16} />
                                    ANSWER
                                </span>

                                <p>{currentCard.answer}</p>

                                <div className="flashcard-flip-hint">
                                    <RotateCcw size={17} />
                                    Click to see question
                                </div>

                            </div>

                        </div>
                    </div>

                    <div className="flashcards-navigation">

                        <button
                            onClick={previousCard}
                            disabled={currentIndex === 0}
                            type="button"
                        >
                            <ChevronLeft size={18} />
                            Previous
                        </button>

                        <button
                            onClick={resetCards}
                            type="button"
                            className="flashcards-reset-btn"
                        >
                            <RotateCcw size={17} />
                            Restart
                        </button>

                        <button
                            onClick={nextCard}
                            disabled={currentIndex === cards.length - 1}
                            type="button"
                        >
                            Next
                            <ChevronRight size={18} />
                        </button>

                    </div>

                    {currentIndex === cards.length - 1 && (
                        <div className="flashcards-completed">
                            <CheckCircle size={20} />
                            You have reached the last flashcard!
                        </div>
                    )}

                </div>
            )}

        </div>
    );
}

export default Flashcards;
