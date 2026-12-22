
import { useState } from "react";
import { CheckCircle, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import "./QuizPlayer.css";

function QuizPlayer({ questions = [], onRestart }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [submitted, setSubmitted] = useState(false);

    if (!Array.isArray(questions) || questions.length === 0) {
        return <p>No quiz questions available.</p>;
    }

    const question = questions[currentIndex];
    const options = Array.isArray(question.options)
        ? question.options
        : [];

    const getOptionText = (option) => {
        if (typeof option === "object" && option !== null) {
            return option.text || option.label || "";
        }
        return String(option);
    };

    const getCorrectAnswer = () => {
        const answer = question.correctAnswer ?? question.answer;
        if (typeof answer === "object" && answer !== null) {
            return answer.text || answer.label || "";
        }
        return String(answer ?? "");
    };

    const isCorrect = (option) =>
        getOptionText(option).trim().toLowerCase() ===
        getCorrectAnswer().trim().toLowerCase();

    const handleNext = () => {
        const updatedAnswers = [
            ...answers,
            {
                selected: selectedAnswer,
                correct: isCorrect(options[selectedAnswer])
            }
        ];

        setAnswers(updatedAnswers);
        setSelectedAnswer(null);
        setSubmitted(false);

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setAnswers(updatedAnswers);
            setSubmitted("finished");
        }
    };

    const score = answers.filter(item => item.correct).length;

    if (submitted === "finished") {
        return (
            <div className="quiz-player">
                <h2>Quiz Completed!</h2>
                <h1>{score} / {questions.length}</h1>
                <p>Your Score</p>
                <button onClick={() => {
                    setCurrentIndex(0);
                    setAnswers([]);
                    setSelectedAnswer(null);
                    setSubmitted(false);
                    onRestart?.();
                }}>
                    <RotateCcw size={18} /> Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="quiz-player">
            <div className="quiz-player-header">
                <h2>Quiz Practice</h2>
                <span>{currentIndex + 1} / {questions.length}</span>
            </div>

            <div className="quiz-progress">
                <div style={{
                    width: `${((currentIndex + 1) / questions.length) * 100}%`
                }} />
            </div>

            <h3>
                {currentIndex + 1}. {question.question}
            </h3>

            <div className="quiz-options">
                {options.map((option, index) => {
                    const correct = isCorrect(option);
                    const className = submitted
                        ? correct
                            ? "correct"
                            : selectedAnswer === index
                                ? "incorrect"
                                : ""
                        : selectedAnswer === index
                            ? "selected"
                            : "";

                    return (
                        <button
                            key={index}
                            className={`quiz-option ${className}`}
                            disabled={submitted}
                            onClick={() => setSelectedAnswer(index)}
                        >
                            <span>{String.fromCharCode(65 + index)}.</span>
                            {getOptionText(option)}
                            {submitted && correct && <CheckCircle size={18} />}
                            {submitted && selectedAnswer === index && !correct &&
                                <XCircle size={18} />}
                        </button>
                    );
                })}
            </div>

            {submitted && (
                <div className="quiz-explanation">
                    <strong>Explanation:</strong>
                    <p>{question.explanation || "No explanation available."}</p>
                </div>
            )}

            <div className="quiz-player-actions">
                {!submitted ? (
                    <button
                        disabled={selectedAnswer === null}
                        onClick={() => setSubmitted(true)}
                    >
                        Submit Answer
                    </button>
                ) : (
                    <button onClick={handleNext}>
                        {currentIndex === questions.length - 1
                            ? "Finish Quiz"
                            : "Next Question"}
                        <ArrowRight size={18} />
                    </button>
                )}
            </div>
        </div>
    );
}

export default QuizPlayer;