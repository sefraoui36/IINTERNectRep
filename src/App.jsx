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

// ========== IMPORTS DASHBOARD UNIVERSITÉ ==========
import UniversiteDashboard from './pages/dashboard/universite/UniversiteDashboard';
import UniversiteOffres from './pages/dashboard/universite/UniversiteOffres';
import UniversiteEvenements from './pages/dashboard/universite/UniversiteEvenements';
import UniversiteInscriptions from './pages/dashboard/universite/UniversiteInscriptions';
import UniversiteCandidatures from './pages/dashboard/universite/UniversiteCandidatures';
import UniversiteProfil from './pages/dashboard/universite/UniversiteProfil';
import UniversiteNotifications from './pages/dashboard/universite/UniversiteNotifications';
import UniversiteParametres from './pages/dashboard/universite/UniversiteParametres';

// Composant pour routes protégées
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div>Chargement...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const { isAuthenticated } = useAuth();
  
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        <Route path="/register/profil" element={<RegisterProfil />} />
        
        {/* ========== ROUTES DASHBOARD ÉTUDIANT ========== */}
        <Route path="/dashboard/etudiant" element={
          <PrivateRoute>
            <EtudiantDashboard />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/petits-jobs" element={
          <PrivateRoute>
            <EtudiantPetitsJobs />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/evenements" element={
          <PrivateRoute>
            <EtudiantEvenements />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/universites" element={
          <PrivateRoute>
            <EtudiantUniversites />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/candidatures" element={
          <PrivateRoute>
            <EtudiantMesCandidatures />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/profil" element={
          <PrivateRoute>
            <EtudiantProfil />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/notifications" element={
          <PrivateRoute>
            <EtudiantNotifications />
          </PrivateRoute>
        } />
        <Route path="/dashboard/etudiant/parametres" element={
          <PrivateRoute>
            <EtudiantParametres />
          </PrivateRoute>
        } />
        
        {/* ========== ROUTES DASHBOARD UNIVERSITÉ ========== */}
        <Route path="/dashboard/universite" element={
          <PrivateRoute>
            <UniversiteDashboard />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/offres" element={
          <PrivateRoute>
            <UniversiteOffres />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/evenements" element={
          <PrivateRoute>
            <UniversiteEvenements />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/inscriptions" element={
          <PrivateRoute>
            <UniversiteInscriptions />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/candidatures" element={
          <PrivateRoute>
            <UniversiteCandidatures />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/profil" element={
          <PrivateRoute>
            <UniversiteProfil />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/notifications" element={
          <PrivateRoute>
            <UniversiteNotifications />
          </PrivateRoute>
        } />
        <Route path="/dashboard/universite/parametres" element={
          <PrivateRoute>
            <UniversiteParametres />
          </PrivateRoute>
        } />
        
        {/* Routes publiques organisations */}
        <Route path="/organisations/entreprise"    element={<EntreprisePublic />} />
        <Route path="/organisations/universite"    element={<UniversitePublic />} />
        <Route path="/organisations/ecole"         element={<EcolePublic />} />
        <Route path="/organisations/association"   element={<AssociationPublic />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;