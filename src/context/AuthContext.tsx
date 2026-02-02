'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthState, AdminUser } from '@/types/types';

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'budget_admin_auth';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    useEffect(() => {
        // Check for existing session
        const stored = localStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
            try {
                const user = JSON.parse(stored) as AdminUser;
                setAuthState({ user, isAuthenticated: true, isLoading: false });
            } catch {
                localStorage.removeItem(AUTH_STORAGE_KEY);
                setAuthState({ user: null, isAuthenticated: false, isLoading: false });
            }
        } else {
            setAuthState({ user: null, isAuthenticated: false, isLoading: false });
        }
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data.user));
                setAuthState({ user: data.user, isAuthenticated: true, isLoading: false });
                return true;
            }
            return false;
        } catch {
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        setAuthState({ user: null, isAuthenticated: false, isLoading: false });
    };

    return (
        <AuthContext.Provider value={{ ...authState, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
