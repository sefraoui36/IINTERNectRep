// src/services/authService.js
import API from './api';

export const authService = {
    // Inscription
    register: async (userData) => {
        const response = await API.post('/users/register/', userData);
        if (response.data.access) {
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            localStorage.setItem('user', JSON.stringify(response.data.user)); // ← AJOUTE CETTE LIGNE
        }
        return response.data;
    },

    // Connexion
    login: async (credentials) => {
        console.log('🔐 Tentative de connexion:', credentials);
        const response = await API.post('/users/login/', credentials);
        console.log('📡 Réponse API:', response.data);
        
        if (response.data.access) {
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            localStorage.setItem('user', JSON.stringify(response.data.user)); // ← AJOUTE CETTE LIGNE
            console.log('✅ Utilisateur sauvegardé:', response.data.user);
        }
        return response.data;
    },

    // Récupérer le profil
    getProfile: async () => {
        const response = await API.get('/users/profile/');
        return response.data;
    },

    // Mettre à jour le profil
    updateProfile: async (data) => {
        const response = await API.put('/users/update-profile/', data);
        if (response.data) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    // Déconnexion
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user'); // ← AJOUTE CETTE LIGNE
        window.location.href = '/login';
    },

    // Vérifier si l'utilisateur est connecté
    isAuthenticated: () => {
        return localStorage.getItem('access_token') !== null;
    }
};