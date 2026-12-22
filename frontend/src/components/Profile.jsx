
import { useEffect, useState } from "react";
import {
    User,
    Mail,
    CalendarDays,
    Save
} from "lucide-react";

import {
    getUserProfile,
    updateUserProfile
} from "../services/authService";

import "./Profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getUserProfile();
                setUser(data.user);
                setName(data.user.name || "");
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Name is required.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const data = await updateUserProfile(name);

            setUser(data.user);
            setName(data.user.name);
            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="profile-page">Loading profile...</div>;

    if (!user) {
        return <div className="profile-page">{error || "Unable to load profile."}</div>;
    }

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <h1>My Profile</h1>
                <p>Manage your personal account information.</p>
            </div>

            <div className="profile-card">

                <div className="profile-avatar">
                    {user.name?.charAt(0).toUpperCase() || "S"}
                </div>

                <h2>{user.name}</h2>
                <p>{user.email}</p>

                <form onSubmit={handleSave}>

                    <div className="profile-field">
                        <label>Full Name</label>
                        <div className="profile-input">
                            <User size={18} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                            />
                        </div>
                    </div>

                    <div className="profile-field">
                        <label>Email Address</label>
                        <div className="profile-input disabled">
                            <Mail size={18} />
                            <input
                                type="email"
                                value={user.email}
                                disabled
                            />
                        </div>
                    </div>

                    <div className="profile-field">
                        <label>Account Created</label>
                        <div className="profile-input disabled">
                            <CalendarDays size={18} />
                            <input
                                type="text"
                                value={new Date(user.createdAt).toLocaleDateString()}
                                disabled
                            />
                        </div>
                    </div>

                    {message && <p className="profile-success">{message}</p>}
                    {error && <p className="profile-error">{error}</p>}

                    <button
                        type="submit"
                        className="profile-save-btn"
                        disabled={saving}
                    >
                        <Save size={18} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Profile;
