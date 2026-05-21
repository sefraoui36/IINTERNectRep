import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Login from './pages/auth/Login';
import ScrollToTop from './components/ScrollToTop'; 
import Register from './pages/auth/Register';
import RegisterProfil from './pages/auth/RegisterProfil';
import LandingPage from './pages/landing/LandingPage';
import EtudiantDashboard from './pages/dashboard/etudiant/EtudiantDashboard';
import EtudiantPetitsJobs from './pages/dashboard/etudiant/EtudiantPetitsJobs';
import EtudiantEvenements from './pages/dashboard/etudiant/EtudiantEvenements';
import EtudiantMesCandidatures from './pages/dashboard/etudiant/EtudiantMesCandidatures';
import EtudiantProfil from './pages/dashboard/etudiant/EtudiantProfil';
import EtudiantNotifications from './pages/dashboard/etudiant/EtudiantNotifications';
import EtudiantParametres from './pages/dashboard/etudiant/EtudiantParametres';
import EtudiantUniversites from './pages/dashboard/etudiant/EtudiantUniversites';
import EntreprisePublic from './pages/public/EntreprisePublic';
import UniversitePublic from './pages/public/UniversitePublic';
import EcolePublic from './pages/public/EcolePublic';
import AssociationPublic from './pages/public/AssociationPublic';

// Imports Dashboard Université
import UniversiteDashboard from './pages/dashboard/universite/UniversiteDashboard';
import UniversiteOffres from './pages/dashboard/universite/UniversiteOffres';
import UniversiteEvenements from './pages/dashboard/universite/UniversiteEvenements';
import UniversiteInscriptions from './pages/dashboard/universite/UniversiteInscriptions';
import UniversiteCandidatures from './pages/dashboard/universite/UniversiteCandidatures';
import UniversiteProfil from './pages/dashboard/universite/UniversiteProfil';
import UniversiteNotifications from './pages/dashboard/universite/UniversiteNotifications';
import UniversiteParametres from './pages/dashboard/universite/UniversiteParametres';

// Imports Dashboard Admin
import AdminDashboard from './pages/dashboard/admin/AdminDashboard';
import AdminGestionUtilisateurs from './pages/dashboard/admin/AdminGestionUtilisateurs';
import AdminOffresJobs from './pages/dashboard/admin/AdminOffresJobs';
import AdminStagesFormations from './pages/dashboard/admin/AdminStagesFormations';
import AdminEvenements from './pages/dashboard/admin/AdminEvenements';
import AdminModeration from './pages/dashboard/admin/AdminModeration';
import AdminProfil from './pages/dashboard/admin/AdminProfil';
import AdminNotifications from './pages/dashboard/admin/AdminNotifications';
import AdminParametres from './pages/dashboard/admin/AdminParametres';
import AdminStats from './pages/dashboard/admin/AdminStats';

// Imports Dashboard Association
import AssociationDashboard from './pages/dashboard/association/AssociationDashboard';
import AssociationEvenements from './pages/dashboard/association/AssociationEvenements';
import AssociationMembres from './pages/dashboard/association/AssociationMembres';
import AssociationCandidatures from './pages/dashboard/association/AssociationCandidatures';
import AssociationProfil from './pages/dashboard/association/AssociationProfil';
import AssociationNotifications from './pages/dashboard/association/AssociationNotifications';
import AssociationParametres from './pages/dashboard/association/AssociationParametres';

// Imports Dashboard Entreprise
import EntrepriseDashboard from './pages/dashboard/entreprise/EntrepriseDashboard';
import EntrepriseOffresStage from './pages/dashboard/entreprise/EntrepriseOffresStage';
import EntrepriseOffresEmploi from './pages/dashboard/entreprise/EntrepriseOffresEmploi';
import EntrepriseCandidatures from './pages/dashboard/entreprise/EntrepriseCandidatures';
import EntrepriseTalents from './pages/dashboard/entreprise/EntrepriseTalents';
import EntrepriseEvenements from './pages/dashboard/entreprise/EntrepriseEvenements';
import EntrepriseEquipe from './pages/dashboard/entreprise/EntrepriseEquipe';
import EntrepriseProfil from './pages/dashboard/entreprise/EntrepriseProfil';
import EntrepriseNotifications from './pages/dashboard/entreprise/EntrepriseNotifications';
import EntrepriseParametres from './pages/dashboard/entreprise/EntrepriseParametres';

// Imports Dashboard Diplômé
// Imports Dashboard Diplômé (chemin correct)
import DashboardDiplome from './pages/dashboard/diplome/DashboardDiplome';
import OffresEmploi from './pages/dashboard/diplome/OffresEmploi';
import OffreEmploiDetail from './pages/dashboard/diplome/OffreEmploiDetail';
import EvenementsDiplome from './pages/dashboard/diplome/EvenementsDiplome';
import CandidaturesDiplome from './pages/dashboard/diplome/CandidaturesDiplome';
import ProfilDiplome from './pages/dashboard/diplome/ProfilDiplome';
import NotificationsDiplome from './pages/dashboard/diplome/NotificationsDiplome';
import ParametresDiplome from './pages/dashboard/diplome/ParametresDiplome';

// Composant pour routes protégées (version simplifiée)
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      Chargement...
    </div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        <Route path="/register/profil" element={<RegisterProfil />} />
        
        {/* Routes publiques organisations */}
        <Route path="/organisations/entreprise" element={<EntreprisePublic />} />
        <Route path="/organisations/universite" element={<UniversitePublic />} />
        <Route path="/organisations/ecole" element={<EcolePublic />} />
        <Route path="/organisations/association" element={<AssociationPublic />} />
        
        {/* ========== ROUTES DASHBOARD ÉTUDIANT ========== */}
        <Route path="/dashboard/etudiant" element={<PrivateRoute><EtudiantDashboard /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/petits-jobs" element={<PrivateRoute><EtudiantPetitsJobs /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/evenements" element={<PrivateRoute><EtudiantEvenements /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/universites" element={<PrivateRoute><EtudiantUniversites /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/candidatures" element={<PrivateRoute><EtudiantMesCandidatures /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/profil" element={<PrivateRoute><EtudiantProfil /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/notifications" element={<PrivateRoute><EtudiantNotifications /></PrivateRoute>} />
        <Route path="/dashboard/etudiant/parametres" element={<PrivateRoute><EtudiantParametres /></PrivateRoute>} />
        
        {/* ========== ROUTES DASHBOARD UNIVERSITÉ ========== */}
        <Route path="/dashboard/universite" element={<PrivateRoute><UniversiteDashboard /></PrivateRoute>} />
        <Route path="/dashboard/universite/offres" element={<PrivateRoute><UniversiteOffres /></PrivateRoute>} />
        <Route path="/dashboard/universite/evenements" element={<PrivateRoute><UniversiteEvenements /></PrivateRoute>} />
        <Route path="/dashboard/universite/inscriptions" element={<PrivateRoute><UniversiteInscriptions /></PrivateRoute>} />
        <Route path="/dashboard/universite/candidatures" element={<PrivateRoute><UniversiteCandidatures /></PrivateRoute>} />
        <Route path="/dashboard/universite/profil" element={<PrivateRoute><UniversiteProfil /></PrivateRoute>} />
        <Route path="/dashboard/universite/notifications" element={<PrivateRoute><UniversiteNotifications /></PrivateRoute>} />
        <Route path="/dashboard/universite/parametres" element={<PrivateRoute><UniversiteParametres /></PrivateRoute>} />
        
        {/* ========== ROUTES DASHBOARD ADMIN ========== */}
        <Route path="/dashboard/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
        <Route path="/dashboard/admin/utilisateurs" element={<PrivateRoute><AdminGestionUtilisateurs /></PrivateRoute>} />
        <Route path="/dashboard/admin/offres" element={<PrivateRoute><AdminOffresJobs /></PrivateRoute>} />
        <Route path="/dashboard/admin/stages" element={<PrivateRoute><AdminStagesFormations /></PrivateRoute>} />
        <Route path="/dashboard/admin/evenements" element={<PrivateRoute><AdminEvenements /></PrivateRoute>} />
        <Route path="/dashboard/admin/moderation" element={<PrivateRoute><AdminModeration /></PrivateRoute>} />
        <Route path="/dashboard/admin/profil" element={<PrivateRoute><AdminProfil /></PrivateRoute>} />
        <Route path="/dashboard/admin/notifications" element={<PrivateRoute><AdminNotifications /></PrivateRoute>} />
        <Route path="/dashboard/admin/parametres" element={<PrivateRoute><AdminParametres /></PrivateRoute>} />
        <Route path="/dashboard/admin/stats" element={<PrivateRoute><AdminStats /></PrivateRoute>} />
        
        {/* ========== ROUTES DASHBOARD ASSOCIATION ========== */}
        <Route path="/dashboard/association" element={<PrivateRoute><AssociationDashboard /></PrivateRoute>} />
        <Route path="/dashboard/association/evenements" element={<PrivateRoute><AssociationEvenements /></PrivateRoute>} />
        <Route path="/dashboard/association/membres" element={<PrivateRoute><AssociationMembres /></PrivateRoute>} />
        <Route path="/dashboard/association/candidatures" element={<PrivateRoute><AssociationCandidatures /></PrivateRoute>} />
        <Route path="/dashboard/association/profil" element={<PrivateRoute><AssociationProfil /></PrivateRoute>} />
        <Route path="/dashboard/association/notifications" element={<PrivateRoute><AssociationNotifications /></PrivateRoute>} />
        <Route path="/dashboard/association/parametres" element={<PrivateRoute><AssociationParametres /></PrivateRoute>} />
        
        {/* ========== ROUTES DASHBOARD ENTREPRISE ========== */}
        <Route path="/dashboard/entreprise" element={<PrivateRoute><EntrepriseDashboard /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/stages" element={<PrivateRoute><EntrepriseOffresStage /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/emplois" element={<PrivateRoute><EntrepriseOffresEmploi /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/candidatures" element={<PrivateRoute><EntrepriseCandidatures /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/talents" element={<PrivateRoute><EntrepriseTalents /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/evenements" element={<PrivateRoute><EntrepriseEvenements /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/equipe" element={<PrivateRoute><EntrepriseEquipe /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/profil" element={<PrivateRoute><EntrepriseProfil /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/notifications" element={<PrivateRoute><EntrepriseNotifications /></PrivateRoute>} />
        <Route path="/dashboard/entreprise/parametres" element={<PrivateRoute><EntrepriseParametres /></PrivateRoute>} />
        
        {/* ========== ROUTES DASHBOARD DIPLÔMÉ ========== */}
        <Route path="/dashboard/diplome" element={<PrivateRoute><DashboardDiplome /></PrivateRoute>} />
        <Route path="/dashboard/diplome/offres" element={<PrivateRoute><OffresEmploi /></PrivateRoute>} />
        <Route path="/dashboard/diplome/offres/:id" element={<PrivateRoute><OffreEmploiDetail /></PrivateRoute>} />
        <Route path="/dashboard/diplome/evenements" element={<PrivateRoute><EvenementsDiplome /></PrivateRoute>} />
        <Route path="/dashboard/diplome/candidatures" element={<PrivateRoute><CandidaturesDiplome /></PrivateRoute>} />
        <Route path="/dashboard/diplome/profil" element={<PrivateRoute><ProfilDiplome /></PrivateRoute>} />
        <Route path="/dashboard/diplome/notifications" element={<PrivateRoute><NotificationsDiplome /></PrivateRoute>} />
        <Route path="/dashboard/diplome/parametres" element={<PrivateRoute><ParametresDiplome /></PrivateRoute>} />
        
        {/* Route par défaut */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;