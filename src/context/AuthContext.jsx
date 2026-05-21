// src/context/AuthContext.jsx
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
        // D'abord, essaie de charger depuis localStorage
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            try {
                const userData = JSON.parse(savedUser);
                setUser(userData);
                setIsAuthenticated(true);
                console.log('👤 Utilisateur chargé depuis localStorage:', userData);
            } catch (e) {
                console.error('Erreur parsing user:', e);
            }
        }
        
        // Ensuite, vérifie avec le token
        if (authService.isAuthenticated()) {
            try {
                const userData = await authService.getProfile();
                setUser(userData);
                setIsAuthenticated(true);
                localStorage.setItem('user', JSON.stringify(userData));
                console.log('👤 Utilisateur chargé depuis API:', userData);
            } catch (error) {
                console.error('Erreur chargement utilisateur:', error);
                authService.logout();
            }
        }
        setLoading(false);
    };

    const register = async (userData) => {
        const response = await authService.register(userData);
        if (response.user) {
            setUser(response.user);
            setIsAuthenticated(true);
        }
        await loadUser();
        return response;
    };

    const login = async (credentials) => {
        const response = await authService.login(credentials);
        console.log('🔐 Login response:', response);
        
        if (response.user) {
            setUser(response.user);
            setIsAuthenticated(true);
            console.log('✅ Utilisateur connecté:', response.user);
        }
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