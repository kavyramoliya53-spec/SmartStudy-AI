
import { useState } from "react";

import {
    Sparkles,
    BookOpen,
    Copy,
    Download,
    RefreshCw
} from "lucide-react";
import { saveStudyHistory } from "../services/historyService";
import { generateNotes } from "../services/aiService";

function NotesGenerator() {

    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [difficulty, setDifficulty] = useState("Intermediate");
    const [length, setLength] = useState("Medium");

    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const handleGenerate = async (e) => {

        e.preventDefault();

        if (!subject.trim() || !topic.trim()) {
            setError("Please enter both subject and topic.");
            return;
        }

        setLoading(true);
        setError("");
        setNotes("");
        setCopied(false);

        try {

            const data = await generateNotes({
                subject,
                topic,
                difficulty,
                length
            });

            if (!data.success) {
                throw new Error(data.message || "Notes generation failed.");
            }

            setNotes(data.notes);

            // Automatically save notes in MongoDB History
            try {
                await saveStudyHistory(
                    `${subject} - ${topic}`,
                    "notes",
                    {
                        subject,
                        topic,
                        difficulty,
                        length,
                        notes: data.notes
                    }
                );

                console.log("Notes history saved successfully.");

            } catch (historyError) {
                console.error("Notes history save error:", historyError);
            }

        } catch (err) {

            console.error("Notes Error:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to generate notes. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    const handleCopy = async () => {

        try {

            await navigator.clipboard.writeText(notes);
            setCopied(true);

        } catch (err) {

            setError("Unable to copy notes. Please copy them manually.");

        }
    };

    const handleDownload = () => {

        const blob = new Blob([notes], {
            type: "text/plain;charset=utf-8"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = `${topic.trim().replace(/\s+/g, "-")}-notes.txt`;

        link.click();

        URL.revokeObjectURL(url);
    };

    return (

        <div className="notes-page">

            <div className="notes-heading">

                <div>
                    <span className="notes-label">
                        <Sparkles size={15} />
                        POWERED BY GENERATIVE AI
                    </span>

                    <h1>AI Notes Generator</h1>

                    <p>
                        Transform any topic into clear,
                        structured study notes.
                    </p>
                </div>

                <div className="notes-heading-icon">
                    <BookOpen size={35} />
                </div>

            </div>

            <div className="notes-layout">

                <form
                    className="notes-form"
                    onSubmit={handleGenerate}
                >

                    <h2>Generate Your Notes</h2>

                    <p className="form-description">
                        Enter your study details below.
                    </p>

                    <div className="form-group">

                        <label>Subject Name</label>

                        <input
                            type="text"
                            placeholder="e.g. Computer Science"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Topic Name</label>

                        <input
                            type="text"
                            placeholder="e.g. JavaScript Functions"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Difficulty Level</label>

                        <select
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label>Notes Length</label>

                        <select
                            value={length}
                            onChange={(e) => setLength(e.target.value)}
                        >
                            <option value="Short">Short</option>
                            <option value="Medium">Medium</option>
                            <option value="Detailed">Detailed</option>
                        </select>

                    </div>

                    {error && (
                        <div className="notes-error">
                            {error}
                        </div>
                    )}

                    <button
                        className="generate-notes-btn"
                        type="submit"
                        disabled={loading}
                    >

                        {loading ? (
                            <>
                                <RefreshCw size={18} className="spin" />
                                Generating Notes...
                            </>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Generate Study Notes
                            </>
                        )}

                    </button>

                </form>

                <div className="notes-result">
                    <div className="result-header">
                        <div>
                            <h2>Generated Notes</h2>
                            <p>Your AI-generated study material.</p>
                        </div>
                        {notes && (
                            <div className="result-actions">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    title="Copy notes"
                                >
                                    <Copy size={17} />
                                </button>

                                <button
                                    type="button"
                                    onClick={handleDownload}
                                    title="Download notes"
                                >
                                    <Download size={17} />
                                </button>

                            </div>
                        )}
                    </div>
                    {notes ? (

                        <div className="generated-notes">

                            <div className="notes-success">
                                <Sparkles size={16} />
                                Notes generated successfully!
                            </div>

                            {copied && (
                                <p className="copy-success">
                                    Notes copied to clipboard!
                                </p>
                            )}

                            <pre>{notes}</pre>

                        </div>

                    ) : (

                        <div className="notes-empty">

                            <div>
                                <BookOpen size={35} />
                            </div>

                            <h3>
                                Your notes will appear here
                            </h3>

                            <p>
                                Enter a subject and topic, then
                                click Generate Study Notes.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
}

export default NotesGenerator;
