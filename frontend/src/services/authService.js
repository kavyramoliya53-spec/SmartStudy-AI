
const DEMO_TOKEN = "smartstudy-demo-token";

const getSavedUser = () => {
    const user = localStorage.getItem("smartstudyUser");
    return user ? JSON.parse(user) : null;
};

const saveUser = (user) => {
    localStorage.setItem("smartstudyUser", JSON.stringify(user));
    localStorage.setItem("smartstudyToken", DEMO_TOKEN);
};

export const signupUser = async (userData) => {
    const user = {
        _id: "demo-" + Date.now(),
        name: userData.name || "Demo Student",
        email: userData.email,
        createdAt: new Date().toISOString()
    };

    saveUser(user);

    return {
        success: true,
        message: "Demo account created successfully",
        user,
        token: DEMO_TOKEN
    };
};

export const loginUser = async (loginData) => {
    if (!loginData.email || !loginData.password) {
        throw new Error("Email and password are required");
    }

    let user = getSavedUser();

    if (!user || user.email !== loginData.email) {
        user = {
            _id: "demo-" + Date.now(),
            name: loginData.email.split("@")[0],
            email: loginData.email,
            createdAt: new Date().toISOString()
        };
    }

    saveUser(user);

    return {
        success: true,
        message: "Demo login successful",
        user,
        token: DEMO_TOKEN
    };
};

export const logoutUser = () => {
    localStorage.removeItem("smartstudyToken");
    localStorage.removeItem("smartstudyUser");
};

export const getUserProfile = async () => {
    const user = getSavedUser();

    if (!user) {
        throw new Error("Please login first");
    }

    return {
        success: true,
        user
    };
};

export const updateUserProfile = async (name) => {
    const user = getSavedUser();

    if (!user) {
        throw new Error("Please login first");
    }

    const updatedUser = {
        ...user,
        name
    };

    saveUser(updatedUser);

    return {
        success: true,
        message: "Profile updated successfully",
        user: updatedUser
    };
};
