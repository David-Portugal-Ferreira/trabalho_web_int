import { useCallback, useContext, useState, createContext, type ReactNode } from "react";
import { TOKEN_KEY } from "../services/apiClient";

export interface SessionUser {
    sub: string;
    provider: string;
    name?: string;
    email?: string;
    picture?: string;
}

interface SessionContextValue {
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    user: SessionUser | null;
    displayName: string;
    startLogin: () => void;
    onLoginCompleted: (user: SessionUser, token: string) => void;
    onLoginFailure: (message: string) => void;
    updateDisplayName: (name: string) => void;
    logout: () => void;
}

export const SessionContext = createContext<SessionContextValue | undefined>(undefined);

function setIdToken(token: string | null) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
}

function readDisplayName(user: SessionUser) {
    return localStorage.getItem(`cn_display_name_${user.sub}`) || user.name || user.email || "";
}

function loadInitialUser(): SessionUser | null {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    try {
        const encodedPayload = token.split(".")[1];
        if (!encodedPayload) return null;

        const base64 = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64));

        if (typeof payload.exp === "number" && payload.exp * 1000 < Date.now()) {
            localStorage.removeItem(TOKEN_KEY);
            return null;
        }

        if (!payload.sub) return null;

        return {
            sub: payload.sub,
            provider: "google",
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
        };
    } catch {
        return null;
    }
}

export function SessionProvider({ children }: { children: ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState<SessionUser | null>(loadInitialUser);
    const [displayName, setDisplayName] = useState(() => user ? readDisplayName(user) : "");
    const [error, setError] = useState<string | null>(null);

    const startLogin = useCallback(() => {
        setIsLoading(true);
        setError(null);
    }, []);

    const onLoginCompleted = useCallback((loggedUser: SessionUser, token: string) => {
        setUser(loggedUser);
        setDisplayName(readDisplayName(loggedUser));
        setError(null);
        setIdToken(token);
        setIsLoading(false);
    }, []);

    const onLoginFailure = useCallback((message: string) => {
        setError(message);
        setIsLoading(false);
    }, []);

    const updateDisplayName = useCallback((name: string) => {
        if (!user) return;
        const trimmedName = name.trim();
        if (!trimmedName) return;

        localStorage.setItem(`cn_display_name_${user.sub}`, trimmedName);
        setDisplayName(trimmedName);
    }, [user]);

    const logout = useCallback(() => {
        setError(null);
        setUser(null);
        setDisplayName("");
        setIdToken(null);
        setIsLoading(false);
    }, []);

    return (
        <SessionContext.Provider
            value={{
                isAuthenticated: user !== null,
                isLoading,
                user,
                displayName,
                error,
                startLogin,
                onLoginCompleted,
                onLoginFailure,
                updateDisplayName,
                logout,
            }}
        >
            {children}
        </SessionContext.Provider>
    );
}

export function useSession(): SessionContextValue {
    const context = useContext(SessionContext);
    if (!context) {
        throw new Error("useSession must be used within a SessionProvider");
    }
    return context;
}
