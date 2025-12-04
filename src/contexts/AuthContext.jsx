import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    async function checkAuth() {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            // Set token in API headers
            API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            const res = await API.get('/auth/me');
            setUser(res.data);
        } catch (error) {
            console.error('Auth check failed:', error);
            localStorage.removeItem('token');
            delete API.defaults.headers.common['Authorization'];
        } finally {
            setLoading(false);
        }
    }

    async function login(email, password) {
        const res = await API.post('/auth/login', { email, password });
        const { token, user } = res.data;

        localStorage.setItem('token', token);
        localStorage.setItem('uid', user._id); // Keep uid for legacy compatibility
        API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setUser(user);
        return user;
    }

    async function signup(name, email, password) {
        const res = await API.post('/auth/signup', { name, email, password });
        const { token, user } = res.data;

        localStorage.setItem('token', token);
        localStorage.setItem('uid', user._id);
        API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setUser(user);
        return user;
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('uid');
        delete API.defaults.headers.common['Authorization'];
        setUser(null);
    }

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
