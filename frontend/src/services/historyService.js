
const API_URL = "http://localhost:5000/api/history";

const getAuthHeaders = () => {
    const token = localStorage.getItem("smartstudyToken");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
};

export const getStudyHistory = async () => {
    const response = await fetch(API_URL, {
        method: "GET",
        headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch history");
    }

    return data.history;
};

export const deleteStudyHistory = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to delete history");
    }

    return data;
};


export const saveStudyHistory = async (title, type, content) => {
    const token = localStorage.getItem("smartstudyToken");

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            title,
            type,
            content
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to save history");
    }

    return data.history;
};
