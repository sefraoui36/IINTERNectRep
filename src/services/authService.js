import API from './api';
// import laxios configuré
export const authService = {
    // Inscription
    register: async (userData) => {
        // envoie une requete a Django
        const response = await API.post('/users/register/', userData);
        if (response.data.access) {
            //token
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
        }
        return response.data;
    },

    // Connexion
    login: async (credentials) => {
        const response = await API.post('/users/login/', credentials);
        if (response.data.access) {
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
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
        const response = await API.put('/users/profile/', data);
        return response.data;
    },

    // Déconnexion
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
    },

    // Vérifier si l'utilisateur est connecté
    isAuthenticated: () => {
        return localStorage.getItem('access_token') !== null;
    }
};