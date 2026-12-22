
import { useState } from "react";
import {
    Sparkles,
    BookOpen,
    CheckCircle,
    RotateCcw,
    Trophy
} from "lucide-react";
import { saveStudyHistory } from "../services/historyService";
import { generateQuiz } from "../services/aiService";

function QuizGenerator() {
    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [difficulty, setDifficulty] = useState("Intermediate");
    const [questionCount, setQuestionCount] = useState(5);

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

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

            setQuestions([]);
            setAnswers({});
            setSubmitted(false);

            const result = await generateQuiz({
                subject,
                topic,
                difficulty,
                questionCount: Number(questionCount)
            });

            if (
                !result.success ||
                !Array.isArray(result.questions) ||
                result.questions.length !== Number(questionCount)
            ) {
                throw new Error("Invalid quiz response from server.");
            }

            setQuestions(result.questions);
            console.log("QUIZ DATA:", result.questions);

            // Automatically save quiz in MongoDB History
            try {
                await saveStudyHistory(
                    `${subject} - ${topic}`,
                    "quiz",
                    {
                        subject,
                        topic,
                        difficulty,
                        questionCount: Number(questionCount),
                        questions: result.questions
                    }
                );

                console.log("Quiz history saved successfully.");

            } catch (historyError) {
                console.error("Quiz history save error:", historyError);
            }

        } catch (err) {
            console.error("Quiz Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to generate quiz. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (questionIndex, option) => {
        if (submitted) return;

        setAnswers((previous) => ({
            ...previous,
            [questionIndex]: option
        }));
    };

    const handleSubmit = () => {
        if (Object.keys(answers).length !== questions.length) {
            setError("Please answer all questions before submitting.");
            return;
        }

        setError("");
        setSubmitted(true);
    };

    const score = questions.reduce((total, question, index) => {
        return total + (
            answers[index] === question.correctAnswer ? 1 : 0
        );
    }, 0);

    const percentage = questions.length
        ? Math.round((score / questions.length) * 100)
        : 0;

    const handleRetake = () => {
        setQuestions([]);
        setAnswers({});
        setSubmitted(false);
        setError("");
    };

    return (
        <div className="quiz-page">

            <div className="quiz-heading">
                <div>
                    <h1>AI Quiz Generator</h1>
                    <p>
                        Generate personalized quizzes and test
                        your knowledge with SmartStudy AI.
                    </p>
                </div>

                <div className="quiz-heading-icon">
                    <BookOpen size={28} />
                </div>
            </div>

            {/* QUIZ FORM */}

            {questions.length === 0 && (
                <form
                    className="quiz-form"
                    onSubmit={handleGenerate}
                >
                    <h2>
                        <Sparkles size={20} />
                        Create Your Quiz
                    </h2>

                    <div className="quiz-form-group">
                        <label>Subject</label>
                        <input
                            type="text"
                            placeholder="Example: Computer Science"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                        />
                    </div>

                    <div className="quiz-form-group">
                        <label>Topic</label>
                        <input
                            type="text"
                            placeholder="Example: JavaScript Functions"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                        />
                    </div>

                    <div className="quiz-form-row">
                        <div className="quiz-form-group">
                            <label>Difficulty</label>

                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <div className="quiz-form-group">
                            <label>Number of Questions</label>

                            <select
                                value={questionCount}
                                onChange={(e) =>
                                    setQuestionCount(Number(e.target.value))
                                }
                            >
                                <option value={5}>5 Questions</option>
                                <option value={10}>10 Questions</option>
                                <option value={15}>15 Questions</option>
                            </select>
                        </div>
                    </div>

                    {error && (
                        <div className="quiz-error">{error}</div>
                    )}

                    <button
                        type="submit"
                        className="quiz-generate-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            "Generating Quiz..."
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Generate Quiz
                            </>
                        )}
                    </button>
                </form>
            )}

            {/* QUIZ QUESTIONS */}

            {questions.length > 0 && (
                <div className="quiz-content">

                    <div className="quiz-topbar">
                        <div>
                            <h2>{topic}</h2>
                            <p>
                                {subject} • {difficulty}
                            </p>
                        </div>

                        <span>
                            {questions.length} Questions
                        </span>
                    </div>

                    {questions.map((question, index) => (
                        <div className="quiz-question-card" key={index}>
                            <div className="quiz-question-number">
                                Question {index + 1}
                            </div>

                            <h3>{question.question}</h3>

                            <div className="quiz-options">
                                {Object.entries(question.options).map(
                                    ([key, value]) => {
                                        const selected = answers[index] === key;
                                        const correct =
                                            question.correctAnswer === key;

                                        let optionClass = "";

                                        if (submitted && correct) {
                                            optionClass = "correct";
                                        } else if (
                                            submitted &&
                                            selected &&
                                            !correct
                                        ) {
                                            optionClass = "incorrect";
                                        } else if (selected) {
                                            optionClass = "selected";
                                        }

                                        return (
                                            <button
                                                type="button"
                                                key={key}
                                                className={`quiz-option ${optionClass}`}
                                                onClick={() =>
                                                    handleAnswer(index, key)
                                                }
                                                disabled={submitted}
                                            >
                                                <span className="option-letter">
                                                    {key}
                                                </span>

                                                <span>{value}</span>

                                                {submitted && correct && (
                                                    <CheckCircle size={18} />
                                                )}
                                            </button>
                                        );
                                    }
                                )}
                            </div>

                            {submitted && (
                                <div className="quiz-explanation">
                                    <strong>Explanation:</strong>
                                    <p>{question.explanation}</p>
                                </div>
                            )}
                        </div>
                    ))}

                    {error && (
                        <div className="quiz-error">{error}</div>
                    )}

                    {!submitted ? (
                        <button
                            className="quiz-submit-btn"
                            onClick={handleSubmit}
                        >
                            Submit Quiz
                        </button>
                    ) : (
                        <div className="quiz-result">
                            <Trophy size={36} />

                            <h2>Quiz Completed!</h2>

                            <div className="quiz-score">
                                {score} / {questions.length}
                            </div>

                            <p>Your Score: {percentage}%</p>

                            <button
                                className="quiz-retake-btn"
                                onClick={handleRetake}
                            >
                                <RotateCcw size={17} />
                                Generate Another Quiz
                            </button>
                        </div>
                    )}
                </div>
            )}

        </div>
    );
}

export default QuizGenerator;
