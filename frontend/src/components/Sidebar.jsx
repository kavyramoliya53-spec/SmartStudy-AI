
import {
    LayoutDashboard,
    MessageCircle,
    NotebookPen,
    Brain,
    BookOpen,
    Layers,
    CalendarDays,
    Settings,
    GraduationCap,
    LogOut
} from "lucide-react";
import { UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";
import { History as HistoryIcon } from "lucide-react";

const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "AI Chat", icon: MessageCircle },
    { name: "Notes Generator", icon: NotebookPen },
    { name: "Quiz Generator", icon: Brain },
    { name: "Summarizer", icon: BookOpen },
    { name: "Flashcards", icon: Layers },
    { name: "Study Planner", icon: CalendarDays },
    { name: "History", icon: HistoryIcon}
];


function Sidebar({ activePage, setActivePage }) {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("smartstudyUser") || "null"
    );

    const handleLogout = () => {
        logoutUser();
        navigate("/login", { replace: true });
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">
                    <GraduationCap size={25} />
                </div>

                <div>
                    <h2>SmartStudy</h2>
                    <span>AI Learning Assistant</span>
                </div>
            </div>

            <div className="sidebar-menu">

                <p className="menu-label">MAIN MENU</p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={`menu-item ${activePage === item.name ? "active" : ""
                                }`}
                            onClick={() => setActivePage(item.name)}
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}

            </div>

            <div className="sidebar-bottom">

                <button
                    className={`menu-item ${activePage === "Profile" ? "active" : ""}`}
                    onClick={() => setActivePage("Profile")}
                >
                    <UserRound size={19} />
                    <span>My Profile</span>
                </button>

                <button
                    className="menu-item"
                    onClick={() => setActivePage("Settings")}
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </button>

                <div className="sidebar-user">

                    <div className="user-avatar">
                        {user?.name?.charAt(0).toUpperCase() || "S"}
                    </div>

                    <div className="user-details">
                        <strong>{user?.name || "Student"}</strong>
                        <span>Free Account</span>
                    </div>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;
