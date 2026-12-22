
import React, { useState } from "react";
import {
    FileText,
    Sparkles,
    Copy,
    Download,
    RefreshCw,
    AlignLeft
} from "lucide-react";
import { saveStudyHistory } from "../services/historyService";
import { generateSummary } from "../services/aiService";

const Summarizer = () => {
    const [inputText, setInputText] = useState("");
    const [length, setLength] = useState("Medium");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    // Generate Summary
    const handleGenerate = async () => {
        if (!inputText.trim()) {
            setError("Please enter some text first.");
            return;
        }

        if (inputText.trim().length < 20) {
            setError("Please enter at least 20 characters.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSummary("");
            setCopied(false);

            const response = await generateSummary({
                text: inputText,
                length: length
            });

            if (response.success) {
                setSummary(response.summary);

                // Automatically save summary in MongoDB History
                try {
                    await saveStudyHistory(
                        `Summary - ${inputText.trim().slice(0, 50)}`,
                        "summary",
                        {
                            originalText: inputText,
                            length,
                            summary: response.summary
                        }
                    );

                    console.log("Summary history saved successfully.");

                } catch (historyError) {
                    console.error("Summary history save error:", historyError);
                }

            } else {
                setError(response.message || "Failed to generate summary.");
            }

        } catch (err) {
            console.error("Summarizer Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to generate summary. Please check your backend server."
            );
        } finally {
            setLoading(false);
        }
    };

    // Copy Summary
    const handleCopy = async () => {
        if (!summary) return;

        try {
            await navigator.clipboard.writeText(summary);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (err) {
            setError("Unable to copy summary.");
        }
    };

    // Download Summary
    const handleDownload = () => {
        if (!summary) return;

        const blob = new Blob([summary], {
            type: "text/plain;charset=utf-8"
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "SmartStudy-AI-Summary.txt";

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    };

    // Clear All
    const handleClear = () => {
        setInputText("");
        setSummary("");
        setError("");
        setCopied(false);
    };

    const wordCount = inputText.trim()
        ? inputText.trim().split(/\s+/).length
        : 0;

    return (
        <div className="summarizer-page">

            {/* Page Header */}
            <div className="summarizer-header">
                <div>
                    <h1>
                        <Sparkles size={27} />
                        AI Text Summarizer
                    </h1>

                    <p>
                        Convert long text into short and easy-to-understand summaries.
                    </p>
                </div>

                <div className="summarizer-icon">
                    <FileText size={32} />
                </div>
            </div>

            {/* Main Content */}
            <div className="summarizer-container">

                {/* Input Section */}
                <div className="summarizer-card">

                    <div className="summarizer-card-header">
                        <h2>
                            <AlignLeft size={20} />
                            Enter Your Text
                        </h2>

                        <span>{wordCount} words</span>
                    </div>

                    <textarea
                        className="summarizer-textarea"
                        placeholder="Paste your notes, article, chapter or any long text here..."
                        value={inputText}
                        onChange={(e) => {
                            setInputText(e.target.value);
                            setError("");
                        }}
                    />

                    <div className="summarizer-controls">

                        <div className="summary-length">
                            <label htmlFor="summaryLength">
                                Summary Length
                            </label>

                            <select
                                id="summaryLength"
                                value={length}
                                onChange={(e) => setLength(e.target.value)}
                            >
                                <option value="Short">Short</option>
                                <option value="Medium">Medium</option>
                                <option value="Detailed">Detailed</option>
                            </select>
                        </div>

                        <div className="summarizer-actions">
                            <button
                                className="summarizer-clear-btn"
                                onClick={handleClear}
                                disabled={loading}
                            >
                                Clear
                            </button>

                            <button
                                className="summarizer-generate-btn"
                                onClick={handleGenerate}
                                disabled={loading || !inputText.trim()}
                            >
                                {loading ? (
                                    <>
                                        <RefreshCw className="spin-icon" size={18} />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Generate Summary
                                    </>
                                )}
                            </button>
                        </div>

                    </div>

                    {error && (
                        <div className="summarizer-error">
                            {error}
                        </div>
                    )}

                </div>

                {/* Output Section */}
                <div className="summarizer-card summary-output-card">

                    <div className="summarizer-card-header">
                        <h2>
                            <Sparkles size={20} />
                            AI Generated Summary
                        </h2>

                        {summary && (
                            <div className="summary-output-actions">

                                <button
                                    onClick={handleCopy}
                                    className="summary-icon-btn"
                                    title="Copy Summary"
                                >
                                    <Copy size={17} />
                                    {copied ? "Copied!" : "Copy"}
                                </button>

                                <button
                                    onClick={handleDownload}
                                    className="summary-icon-btn"
                                    title="Download Summary"
                                >
                                    <Download size={17} />
                                    Download
                                </button>

                            </div>
                        )}
                    </div>

                    <div className="summary-result">

                        {loading ? (
                            <div className="summary-placeholder">
                                <RefreshCw
                                    size={30}
                                    className="spin-icon"
                                />

                                <h3>Generating your summary...</h3>

                                <p>
                                    SmartStudy AI is analyzing your text.
                                    Please wait.
                                </p>
                            </div>
                        ) : summary ? (
                            <div className="summary-text">
                                {summary}
                            </div>
                        ) : (
                            <div className="summary-placeholder">
                                <FileText size={42} />

                                <h3>Your summary will appear here</h3>

                                <p>
                                    Enter your text and click Generate Summary
                                    to get started.
                                </p>
                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Summarizer;
