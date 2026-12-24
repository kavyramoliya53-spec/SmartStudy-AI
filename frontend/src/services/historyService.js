
const STORAGE_KEY = "demoStudyHistory";

const getHistory = () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

const saveHistory = (history) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getStudyHistory = async () => {
    return getHistory();
};

export const deleteStudyHistory = async (id) => {
    const history = getHistory();

    const updatedHistory = history.filter(
        item => String(item._id || item.id) !== String(id)
    );

    saveHistory(updatedHistory);

    return {
        success: true,
        message: "History deleted successfully"
    };
};

export const saveStudyHistory = async (title, type, content) => {
    const history = getHistory();

    const newHistory = {
        _id: String(Date.now()),
        title,
        type,
        content,
        createdAt: new Date().toISOString()
    };

    history.unshift(newHistory);
    saveHistory(history);

    return newHistory;
};
