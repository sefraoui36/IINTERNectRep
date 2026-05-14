import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        if (authService.isAuthenticated()) {
            try {
                const userData = await authService.getProfile();
                setUser(userData);
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Erreur chargement utilisateur:', error);
                authService.logout();
            }
        }
        setLoading(false);
    };

    const register = async (userData) => {
        const response = await authService.register(userData);
        await loadUser();
        return response;
    };

    const login = async (credentials) => {
        const response = await authService.login(credentials);
        await loadUser();
        return response;
    };

    const logout = () => {
        authService.logout();
        setUser(null);
        setIsAuthenticated(false);
    };

    const updateProfile = async (data) => {
        const response = await authService.updateProfile(data);
        setUser(response);
        return response;
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            isAuthenticated,
            register,
            login,
            logout,
            updateProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
};