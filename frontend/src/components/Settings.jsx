
import { useEffect, useState } from "react";
import {
    Settings as SettingsIcon,
    BookOpen,
    Bell,
    Save,
    RotateCcw,
    CheckCircle
} from "lucide-react";

function Settings() {

    const [dailyGoal, setDailyGoal] = useState(3);
    const [difficulty, setDifficulty] = useState("Medium");
    const [reminders, setReminders] = useState(true);
    const [notifications, setNotifications] = useState(true);
    const [saved, setSaved] = useState(false);

    // Load saved settings
    useEffect(() => {
        const savedSettings = localStorage.getItem("smartStudySettings");

        if (savedSettings) {
            try {
                const settings = JSON.parse(savedSettings);

                setDailyGoal(settings.dailyGoal ?? 3);
                setDifficulty(settings.difficulty ?? "Medium");
                setReminders(settings.reminders ?? true);
                setNotifications(settings.notifications ?? true);
            } catch (error) {
                console.error("Unable to load settings:", error);
            }
        }
    }, []);

    // Save settings
    const handleSave = () => {
        const settings = {
            dailyGoal,
            difficulty,
            reminders,
            notifications
        };

        localStorage.setItem(
            "smartStudySettings",
            JSON.stringify(settings)
        );

        setSaved(true);

        setTimeout(() => {
            setSaved(false);
        }, 2500);
    };

    // Reset settings
    const handleReset = () => {
        setDailyGoal(3);
        setDifficulty("Medium");
        setReminders(true);
        setNotifications(true);

        localStorage.removeItem("smartStudySettings");
        setSaved(false);
    };

    return (
        <div className="settings-page">

            <div className="settings-header">
                <div>
                    <span className="settings-tag">
                        <SettingsIcon size={15} />
                        PERSONALIZATION
                    </span>

                    <h1>Settings</h1>

                    <p>
                        Customize your SmartStudy AI learning experience.
                    </p>
                </div>
            </div>

            {/* Study Preferences */}

            <div className="settings-card">

                <div className="settings-card-heading">
                    <BookOpen size={22} />
                    <div>
                        <h2>Study Preferences</h2>
                        <p>Manage your learning preferences.</p>
                    </div>
                </div>

                <div className="settings-option">
                    <div>
                        <h3>Daily Study Goal</h3>
                        <p>Set how many hours you want to study daily.</p>
                    </div>

                    <select
                        value={dailyGoal}
                        onChange={(e) =>
                            setDailyGoal(Number(e.target.value))
                        }
                    >
                        <option value={1}>1 Hour</option>
                        <option value={2}>2 Hours</option>
                        <option value={3}>3 Hours</option>
                        <option value={4}>4 Hours</option>
                        <option value={5}>5 Hours</option>
                        <option value={6}>6 Hours</option>
                        <option value={8}>8 Hours</option>
                    </select>
                </div>

                <div className="settings-option">
                    <div>
                        <h3>Default Difficulty</h3>
                        <p>Choose your preferred learning level.</p>
                    </div>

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

            </div>

            {/* Notifications */}

            <div className="settings-card">

                <div className="settings-card-heading">
                    <Bell size={22} />
                    <div>
                        <h2>Notifications</h2>
                        <p>Manage your study notifications preferences.</p>
                    </div>
                </div>

                <div className="settings-option">
                    <div>
                        <h3>Study Reminders</h3>
                        <p>Enable or disable study reminder preference.</p>
                    </div>

                    <label className="settings-switch">
                        <input
                            type="checkbox"
                            checked={reminders}
                            onChange={(e) =>
                                setReminders(e.target.checked)
                            }
                        />
                        <span></span>
                    </label>
                </div>

                <div className="settings-option">
                    <div>
                        <h3>App Notifications</h3>
                        <p>Enable or disable app notification preference.</p>
                    </div>

                    <label className="settings-switch">
                        <input
                            type="checkbox"
                            checked={notifications}
                            onChange={(e) =>
                                setNotifications(e.target.checked)
                            }
                        />
                        <span></span>
                    </label>
                </div>

            </div>

            {/* Actions */}

            <div className="settings-actions">

                <button
                    className="settings-save-btn"
                    onClick={handleSave}
                >
                    <Save size={17} />
                    Save Changes
                </button>

                <button
                    className="settings-reset-btn"
                    onClick={handleReset}
                >
                    <RotateCcw size={17} />
                    Reset
                </button>

            </div>

            {saved && (
                <div className="settings-success">
                    <CheckCircle size={18} />
                    Settings saved successfully!
                </div>
            )}

        </div>
    );
}

export default Settings;
