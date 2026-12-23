
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const sendMessage = async (message) => {
    const response = await API.post("/ai/chat", {
        message
    });

    return response.data;
};

export const generateNotes = async (notesData) => {
    const response = await API.post(
        "/ai/generate-notes",
        notesData
    );

    return response.data;
};

export const generateQuiz = async (quizData) => {
    const response = await API.post(
        "/ai/generate-quiz",
        quizData
    );

    return response.data;
};


export const generateSummary = async (summaryData) => {
    const response = await API.post(
        "/ai/summarize",
        summaryData
    );

    return response.data;
};

export const generateFlashcards = async (flashcardData) => {
    const response = await API.post(
        "/ai/generate-flashcards",
        flashcardData
    );

    return response.data;
};


export const generateStudyPlan = async (studyData) => {
    const response = await API.post(
        "/ai/generate-study-plan",
        studyData
    );

    return response.data;
};
