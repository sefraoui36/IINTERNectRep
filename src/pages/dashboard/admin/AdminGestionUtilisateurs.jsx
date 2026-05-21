// src/pages/dashboard/admin/AdminGestionUtilisateurs.jsx
import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { 
  Search, Eye, Edit, Ban, Trash2, UserCheck, Download,
  Users, Building2, GraduationCap, Heart, RefreshCw
} from 'lucide-react';
import { SidebarAdmin } from '../../../components/Layout/SidebarAdmin';
import { Button } from '../../../components/UI/Button';
import { useAuth } from '../../../context/AuthContext';
import { ThemeToggle } from '../../../components/UI/ThemeToggle';
import API from '../../../services/api';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Animation simplifiée sans css helper
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Container = styled.div`
  min-height: 100vh;
  background: ${p => p.theme.background};
`;

const MainContent = styled.main`
  margin-left: 260px;
  padding: 28px 36px 48px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageTitle = styled.div`
  h1 {
    font-size: 26px;
    font-weight: 700;
    color: ${p => p.theme.text.primary};
  }
  p {
    font-size: 13px;
    color: ${p => p.theme.text.secondary};
    margin-top: 4px;
  }
`;

const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  padding: 8px 16px;
  width: 280px;
  
  input {
    background: transparent;
    border: none;
    outline: none;
    color: ${p => p.theme.text.primary};
    width: 100%;
  }
`;

// Version simplifiée du bouton refresh SANS animation conditionnelle
const RefreshButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${p => p.theme.border};
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(155, 89, 230, 0.12);
    border-color: rgba(155, 89, 230, 0.4);
  }
`;

const FiltersBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const FilterSelect = styled.select`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 10px;
  padding: 8px 16px;
  color: ${p => p.theme.text.primary};
  font-size: 13px;
  cursor: pointer;
`;

const UsersTable = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 20px;
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 0.8fr;
  padding: 16px 20px;
  background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  border-bottom: 1px solid ${p => p.theme.border};
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  text-transform: uppercase;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 0.8fr;
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border};
  align-items: center;
  transition: all 0.2s;
  
  &:hover {
    background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'};
  }
  
  &:last-child { border-bottom: none; }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    color: ${p => p.$color || '#9B59E6'};
  }
  
  .name {
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 2px;
  }
  
  .email {
    font-size: 12px;
    color: ${p => p.theme.text.secondary};
  }
`;

const RoleBadge = styled.span`
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${p => p.$bg || 'rgba(155,89,230,0.1)'};
  color: ${p => p.$color || '#9B59E6'};
  display: inline-block;
`;

const StatusBadge = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${p => p.$active ? '#34D399' : '#A1A1AA'};
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${p => p.$active ? '#34D399' : '#A1A1AA'};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 6px;
  
  button {
    padding: 6px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
    transition: all 0.2s;
    
    &:hover {
      background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
      color: ${p => p.theme.text.primary};
    }
    
    &.delete:hover { color: #EF4444; }
    &.activate:hover { color: #34D399; }
    &.suspend:hover { color: #FFC107; }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding: 16px 0;
  
  .pages {
    display: flex;
    gap: 8px;
  }
  
  .page-btn {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid ${p => p.theme.border};
    background: transparent;
    color: ${p => p.theme.text.secondary};
    cursor: pointer;
    
    &.active {
      background: #FFC107;
      border-color: #FFC107;
      color: #0A0A0F;
    }
    
    &:hover:not(.active) {
      background: ${p => p.theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
    }
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  
  svg {
    animation: ${spin} 1s linear infinite;
  }
`;

function AdminGestionUtilisateurs() {
  const { user: authUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const adminUser = { name: authUser?.username || 'Admin System' };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setRefreshing(true);
    try {
      const response = await API.get('/users/admin/users/');
      console.log('📊 Users API Response:', response.data);
      
      const formattedUsers = response.data.map(user => ({
        id: user.id,
        name: getDisplayName(user),
        email: user.email,
        role: user.user_type,
        status: user.is_active ? 'active' : 'suspended',
        date: user.date_joined ? new Date(user.date_joined).toLocaleDateString('fr-FR') : 'N/A',
        lastActive: user.last_login ? formatLastActive(user.last_login) : 'Jamais',
        avatar: getInitials(user)
      }));
      
      setUsers(formattedUsers);
    } catch (error) {
      console.error('Erreur chargement utilisateurs:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const getDisplayName = (user) => {
    if (user.user_type === 'entreprise') {
      return user.nom_entreprise || user.username;
    } else if (user.user_type === 'universite') {
      return user.nom_etablissement || user.username;
    }
    return `${user.first_name} ${user.last_name}`.trim() || user.username;
  };

  const getInitials = (user) => {
    const name = getDisplayName(user);
    return name.substring(0, 2).toUpperCase();
  };

  const formatLastActive = (dateString) => {
    const lastActive = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - lastActive) / (1000 * 60 * 60));
    if (diffHours < 1) return 'À l\'instant';
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    return `Il y a ${Math.floor(diffHours / 24)}j`;
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    const action = currentStatus === 'active' ? 'suspendre' : 'activer';
    if (window.confirm(`Êtes-vous sûr de vouloir ${action} cet utilisateur ?`)) {
      try {
        await API.post(`/users/admin/users/${userId}/toggle-status/`);
        fetchUsers();
      } catch (error) {
        console.error('Erreur changement statut:', error);
        alert('Erreur lors du changement de statut');
      }
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer définitivement ${userName} ?`)) {
      try {
        await API.delete(`/users/admin/users/${userId}/delete/`);
        fetchUsers();
      } catch (error) {
        console.error('Erreur suppression:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const getRoleConfig = (role) => {
    const configs = {
      etudiant: { label: 'Étudiant', bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' },
      stagiaire: { label: 'Stagiaire', bg: 'rgba(52,152,219,0.1)', color: '#3498DB' },
      diplome: { label: 'Diplômé', bg: 'rgba(26,188,156,0.1)', color: '#1ABC9C' },
      entreprise: { label: 'Entreprise', bg: 'rgba(255,193,7,0.1)', color: '#FFC107' },
      universite: { label: 'Université', bg: 'rgba(89,168,230,0.1)', color: '#59A8E6' },
      association: { label: 'Association', bg: 'rgba(52,211,153,0.1)', color: '#34D399' },
      admin: { label: 'Admin', bg: 'rgba(239,68,68,0.1)', color: '#EF4444' },
    };
    return configs[role] || { label: role, bg: 'rgba(155,89,230,0.1)', color: '#9B59E6' };
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (loading) {
    return (
      <Container>
        <SidebarAdmin user={adminUser} />
        <MainContent>
          <LoadingSpinner>
            <RefreshCw size={32} />
          </LoadingSpinner>
        </MainContent>
      </Container>
    );
  }

  return (
    <Container>
      <SidebarAdmin user={adminUser} />
      <MainContent>
        <TopBar>
          <PageTitle>
            <h1>Gestion des utilisateurs</h1>
            <p>Gérez tous les comptes de la plateforme</p>
          </PageTitle>
          <TopBarActions>
            <SearchBar>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Rechercher un utilisateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchBar>
            <RefreshButton onClick={fetchUsers}>
              <RefreshCw size={18} />
            </RefreshButton>
            <Button variant="outline"><Download size={16} /> Exporter</Button>
            <ThemeToggle />
          </TopBarActions>
        </TopBar>

        <FiltersBar>
          <FilterSelect value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
            <option value="all">Tous les rôles</option>
            <option value="etudiant">Étudiants</option>
            <option value="stagiaire">Stagiaires</option>
            <option value="diplome">Diplômés</option>
            <option value="entreprise">Entreprises</option>
            <option value="universite">Universités</option>
            <option value="association">Associations</option>
            <option value="admin">Administrateurs</option>
          </FilterSelect>
          
          <FilterSelect value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Tous les statuts</option>
            <option value="active">Actif</option>
            <option value="suspended">Suspendu</option>
          </FilterSelect>
        </FiltersBar>

        <UsersTable>
          <TableHeader>
            <span>Utilisateur</span>
            <span>Rôle</span>
            <span>Statut</span>
            <span>Date d'inscription</span>
            <span>Dernière activité</span>
            <span>Actions</span>
          </TableHeader>
          
          {paginatedUsers.length > 0 ? (
            paginatedUsers.map((user) => {
              const roleConfig = getRoleConfig(user.role);
              const isActive = user.status === 'active';
              
              return (
                <TableRow key={user.id}>
                  <UserInfo>
                    <div className="avatar" style={{ background: roleConfig.bg, color: roleConfig.color }}>
                      {user.avatar}
                    </div>
                    <div>
                      <div className="name">{user.name}</div>
                      <div className="email">{user.email}</div>
                    </div>
                  </UserInfo>
                  <td>
                    <RoleBadge $bg={roleConfig.bg} $color={roleConfig.color}>
                      {roleConfig.label}
                    </RoleBadge>
                  </td>
                  <td>
                    <StatusBadge $active={isActive}>
                      <div className="dot" />
                      {isActive ? 'Actif' : 'Suspendu'}
                    </StatusBadge>
                  </td>
                  <td style={{ fontSize: 13, color: '#A1A1AA' }}>{user.date}</td>
                  <td style={{ fontSize: 13, color: '#A1A1AA' }}>{user.lastActive}</td>
                  <td>
                    <ActionButtons>
                      <button title="Voir"><Eye size={16} /></button>
                      <button title="Modifier"><Edit size={16} /></button>
                      <button 
                        className={isActive ? "suspend" : "activate"}
                        title={isActive ? "Suspendre" : "Activer"}
                        onClick={() => handleToggleStatus(user.id, user.status)}
                      >
                        {isActive ? <Ban size={16} /> : <UserCheck size={16} />}
                      </button>
                      <button 
                        className="delete" 
                        title="Supprimer"
                        onClick={() => handleDeleteUser(user.id, user.name)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </ActionButtons>
                  </td>
                </TableRow>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '60px', color: '#A1A1AA' }}>
              <Users size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
              <p>Aucun utilisateur trouvé</p>
            </div>
          )}
        </UsersTable>

        {filteredUsers.length > 0 && (
          <Pagination>
            <span style={{ fontSize: 13, color: '#A1A1AA' }}>
              Affichage de {(currentPage - 1) * itemsPerPage + 1} à {Math.min(currentPage * itemsPerPage, filteredUsers.length)} sur {filteredUsers.length} utilisateurs
            </span>
            <div className="pages">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          </Pagination>
        )}
      </MainContent>
    </Container>
  );
}

export default AdminGestionUtilisateurs;