
import { useEffect, useState } from "react";
import { Play, Pause, Square, Clock } from "lucide-react";

function StudyTimer({ onStop }) {
    const [status, setStatus] = useState("idle");
    const [elapsed, setElapsed] = useState(0);
    const [segmentStart, setSegmentStart] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (status !== "running" || !segmentStart) return;

        const timer = setInterval(() => {
            const currentSegment = Math.floor(
                (Date.now() - segmentStart) / 1000
            );

            setElapsed(previous => previous + currentSegment);
            setSegmentStart(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, [status, segmentStart]);

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return [hours, minutes, secs]
            .map(value => String(value).padStart(2, "0"))
            .join(":");
    };

    const startTimer = () => {
        setError("");
        setElapsed(0);
        setSegmentStart(Date.now());
        setStatus("running");
    };

    const pauseTimer = () => {
        if (segmentStart) {
            setElapsed(previous =>
                previous + Math.floor((Date.now() - segmentStart) / 1000)
            );
        }

        setSegmentStart(null);
        setStatus("paused");
    };

    const resumeTimer = () => {
        setSegmentStart(Date.now());
        setStatus("running");
    };

    const stopTimer = () => {
        const finalElapsed = elapsed + (
            segmentStart
                ? Math.floor((Date.now() - segmentStart) / 1000)
                : 0
        );

        const previousTime = Number(
            localStorage.getItem("demoStudyTime") || 0
        );

        localStorage.setItem(
            "demoStudyTime",
            String(previousTime + finalElapsed)
        );

        const sessions = Number(
            localStorage.getItem("demoSessions") || 0
        );

        localStorage.setItem("demoSessions", String(sessions + 1));

        const activity = JSON.parse(
            localStorage.getItem("demoActivity") || "[]"
        );

        activity.push({
            id: Date.now(),
            title: "Study Session",
            type: "Study Timer",
            createdAt: new Date().toISOString(),
            date: new Date().toISOString().split("T")[0]
        });

        localStorage.setItem("demoActivity", JSON.stringify(activity));

        setStatus("idle");
        setElapsed(0);
        setSegmentStart(null);

        if (onStop) onStop();
    };

    return (
        <div className="study-timer-card">
            <div className="study-timer-info">
                <div className="study-timer-icon">
                    <Clock size={25} />
                </div>

                <div>
                    <h2>Study Timer</h2>
                    <p>Track your focused study time.</p>
                </div>
            </div>

            <div className="study-timer-display">
                {formatTime(elapsed + (
                    status === "running" && segmentStart
                        ? Math.floor((Date.now() - segmentStart) / 1000)
                        : 0
                ))}
            </div>

            <div className="study-timer-status">
                {status === "running" && "Study session in progress"}
                {status === "paused" && "Study session paused"}
                {status === "idle" && "Ready to start studying"}
            </div>

            <div className="study-timer-actions">
                {status === "idle" && (
                    <button
                        className="timer-btn start"
                        onClick={startTimer}
                        disabled={busy}
                    >
                        <Play size={17} />
                        Start Study
                    </button>
                )}

                {status === "running" && (
                    <>
                        <button
                            className="timer-btn pause"
                            onClick={pauseTimer}
                            disabled={busy}
                        >
                            <Pause size={17} />
                            Pause
                        </button>

                        <button
                            className="timer-btn stop"
                            onClick={stopTimer}
                            disabled={busy}
                        >
                            <Square size={16} />
                            Stop & Save
                        </button>
                    </>
                )}

                {status === "paused" && (
                    <>
                        <button
                            className="timer-btn start"
                            onClick={resumeTimer}
                            disabled={busy}
                        >
                            <Play size={17} />
                            Resume
                        </button>

                        <button
                            className="timer-btn stop"
                            onClick={stopTimer}
                            disabled={busy}
                        >
                            <Square size={16} />
                            Stop & Save
                        </button>
                    </>
                )}
            </div>

            {error && <p className="timer-error">{error}</p>}
        </div>
    );
}

export default StudyTimer;
