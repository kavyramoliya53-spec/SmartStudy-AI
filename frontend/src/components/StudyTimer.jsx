
import { useEffect, useState } from "react";
import axios from "axios";
import { Play, Pause, Square, Clock } from "lucide-react";

function StudyTimer({ onStop }) {
    const [status, setStatus] = useState("idle");
    const [elapsed, setElapsed] = useState(0);
    const [segmentStart, setSegmentStart] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const API = "http://localhost:5000/api/progress/session";

    const getConfig = () => {
        const token = localStorage.getItem("smartstudyToken");

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    };

    useEffect(() => {
        if (status !== "running" || !segmentStart) return;

        const timer = setInterval(() => {
            const currentSegment = Math.floor(
                (Date.now() - segmentStart) / 1000
            );

            setElapsed((previous) => previous + currentSegment);
            setSegmentStart(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, [status, segmentStart]);

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return [hours, minutes, secs]
            .map((value) => String(value).padStart(2, "0"))
            .join(":");
    };

    const startTimer = async () => {
        setBusy(true);
        setError("");

        try {
            await axios.post(`${API}/start`, {}, getConfig());

            setElapsed(0);
            setSegmentStart(Date.now());
            setStatus("running");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not start the study timer."
            );
        } finally {
            setBusy(false);
        }
    };

    const pauseTimer = async () => {
        setBusy(true);
        setError("");

        try {
            await axios.post(`${API}/pause`, {}, getConfig());

            if (segmentStart) {
                setElapsed((previous) =>
                    previous + Math.floor(
                        (Date.now() - segmentStart) / 1000
                    )
                );
            }

            setSegmentStart(null);
            setStatus("paused");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not pause the timer."
            );
        } finally {
            setBusy(false);
        }
    };

    const resumeTimer = async () => {
        setBusy(true);
        setError("");

        try {
            await axios.post(`${API}/resume`, {}, getConfig());

            setSegmentStart(Date.now());
            setStatus("running");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not resume the timer."
            );
        } finally {
            setBusy(false);
        }
    };

    const stopTimer = async () => {
        setBusy(true);
        setError("");

        try {
            await axios.post(`${API}/stop`, {}, getConfig());

            setStatus("idle");
            setElapsed(0);
            setSegmentStart(null);

            if (onStop) onStop();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not stop the timer."
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="study-timer-card">
            <div className="study-timer-info">
                <div className="study-timer-icon">
                    <Clock size={25} />
                </div>

                <div>
                    <h2>Study Timer</h2>
                    <p>
                        Track your focused study time.
                    </p>
                </div>
            </div>

            <div className="study-timer-display">
                {formatTime(elapsed)}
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

            {busy && <p className="timer-message">Please wait...</p>}

            {error && (
                <p className="timer-error">{error}</p>
            )}
        </div>
    );
}

export default StudyTimer;
