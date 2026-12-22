
const API_URL = "http://localhost:5000/api/auth";

export const signupUser = async (userData) => {
    const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Signup failed");
    }

    return data;
};

export const loginUser = async (loginData) => {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
};

export const logoutUser = () => {
    localStorage.removeItem("smartstudyToken");
    localStorage.removeItem("smartstudyUser");
};

export const getUserProfile = async () => {
    const token = localStorage.getItem("smartstudyToken");

    const response = await fetch(`${API_URL}/me`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile");
    }

    return data;
};


export const updateUserProfile = async (name) => {
    const token = localStorage.getItem("smartstudyToken");

    const response = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
    }

    localStorage.setItem("smartstudyUser", JSON.stringify(data.user));

    return data;
};