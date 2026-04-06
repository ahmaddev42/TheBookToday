// Sample users database (in real app, this would be backend API)
const DEFAULT_USERS = [
    {
        id: 1,
        name: "John Doe",
        email: "user@example.com",
        password: "user123",
        role: "user",
    },
    {
        id: 2,
        name: "Admin User",
        email: "admin@example.com",
        password: "admin123",
        role: "admin",
    },
    {
        id: 3,
        name: "Sarah Smith",
        email: "sarah@example.com",
        password: "sarah123",
        role: "user",
    },
];

// Initialize users from localStorage or use defaults
const initializeUsers = () => {
    const storedUsers = localStorage.getItem("registeredUsers");
    if (storedUsers) {
        return JSON.parse(storedUsers);
    }
    // Save default users to localStorage
    localStorage.setItem("registeredUsers", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
};

// Get all users from localStorage
const getAllUsers = () => {
    const storedUsers = localStorage.getItem("registeredUsers");
    if (storedUsers) {
        return JSON.parse(storedUsers);
    }
    return initializeUsers();
};

// Save users to localStorage
const saveUsers = (users: any[]) => {
    localStorage.setItem("registeredUsers", JSON.stringify(users));
};

export interface User {
    id: number;
    name: string;
    email: string;
    role: "user" | "admin";
}

export const authenticateUser = (
    email: string,
    password: string
): User | null => {
    const users = getAllUsers();
    const user = users.find(
        (u: any) => u.email === email && u.password === password
    );

    if (user) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
    }

    return null;
};

export const registerUser = (
    name: string,
    email: string,
    password: string,
    phone: string
): User | null => {
    const users = getAllUsers();

    // Check if user already exists
    const existingUser = users.find((u: any) => u.email === email);
    if (existingUser) {
        return null; // User already exists
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role: "user" as const,
    };

    // Add to users array and save to localStorage
    users.push(newUser);
    saveUsers(users);

    return {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
    };
};

export const getCurrentUser = (): User | null => {
    const userStr = localStorage.getItem("currentUser");
    if (userStr) {
        return JSON.parse(userStr);
    }
    return null;
};

export const setCurrentUser = (user: User): void => {
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("isAdmin", user.role === "admin" ? "true" : "false");
};

export const clearCurrentUser = (): void => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("isAdmin");
};

// Initialize users on module load
initializeUsers();
