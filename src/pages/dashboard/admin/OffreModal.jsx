// src/components/Admin/OffreModal.jsx
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import Button from '../UI/Button';
import Input from '../UI/Input';
import API from '../../services/api';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${p => p.theme.surface};
  border: 1px solid ${p => p.theme.border};
  border-radius: 24px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  h2 {
    font-size: 20px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
  }
  
  button {
    background: none;
    border: none;
    cursor: pointer;
    color: ${p => p.theme.text.secondary};
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
  
  label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: ${p => p.theme.text.primary};
    margin-bottom: 8px;
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  
  &:focus {
    border-color: #9B59E6;
  }
`;

const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  resize: vertical;
  min-height: 100px;
  
  &:focus {
    border-color: #9B59E6;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  background: ${p => p.theme.background};
  border: 1px solid ${p => p.theme.border};
  border-radius: 12px;
  color: ${p => p.theme.text.primary};
  font-size: 14px;
  outline: none;
  
  &:focus {
    border-color: #9B59E6;
  }
`;

const ImageUpload = styled.div`
  border: 2px dashed ${p => p.theme.border};
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    border-color: #9B59E6;
    background: rgba(155,89,230,0.05);
  }
  
  img {
    max-width: 100%;
    max-height: 150px;
    border-radius: 8px;
    margin-top: 10px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
`;

function OffreModal({ isOpen, onClose, offre, onSave }) {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    type: 'job_etudiant',
    lieu: '',
    salaire: '',
    type_emploi: 'Flexible',
    date_limite: '',
    niveau_min: 'Bac',
    ville: '',
    image: null,
    image_preview: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (offre) {
      setFormData({
        titre: offre.titre || '',
        description: offre.description || '',
        type: offre.type || 'job_etudiant',
        lieu: offre.lieu || '',
        salaire: offre.salaire || '',
        type_emploi: offre.type_emploi || 'Flexible',
        date_limite: offre.date_limite || '',
        niveau_min: offre.niveau_min || 'Bac',
        ville: offre.ville || '',
        image: null,
        image_preview: offre.image_url || ''
      });
    } else {
      setFormData({
        titre: '',
        description: '',
        type: 'job_etudiant',
        lieu: '',
        salaire: '',
        type_emploi: 'Flexible',
        date_limite: '',
        niveau_min: 'Bac',
        ville: '',
        image: null,
        image_preview: ''
      });
    }
  }, [offre]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        image_preview: URL.createObjectURL(file)
      });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const data = new FormData();
      data.append('titre', formData.titre);
      data.append('description', formData.description);
      data.append('type', formData.type);
      data.append('lieu', formData.lieu);
      data.append('salaire', formData.salaire);
      data.append('type_emploi', formData.type_emploi);
      data.append('date_limite', formData.date_limite);
      data.append('niveau_min', formData.niveau_min);
      data.append('ville', formData.ville);
      if (formData.image) {
        data.append('image', formData.image);
      }
      
      if (offre) {
        await API.put(`/offres/admin/offres/${offre.id}/`, data);
      } else {
        await API.post('/offres/admin/offres/', data);
      }
      onSave();
      onClose();
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <h2>{offre ? 'Modifier l\'offre' : 'Ajouter une offre'}</h2>
          <button onClick={onClose}><X size={20} /></button>
        </ModalHeader>
        
        <FormGroup>
          <label>Titre de l'offre *</label>
          <StyledInput 
            value={formData.titre}
            onChange={(e) => setFormData({...formData, titre: e.target.value})}
            placeholder="Ex: Job étudiant - Vendeur"
          />
        </FormGroup>
        
        <FormGroup>
          <label>Description *</label>
          <StyledTextArea 
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Décrivez les missions, horaires, etc."
          />
        </FormGroup>
        
        <FormGroup>
          <label>Type d'offre</label>
          <Select 
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="job_etudiant">Job Étudiant</option>
            <option value="stage">Stage</option>
            <option value="emploi">Emploi</option>
            <option value="alternance">Alternance</option>
          </Select>
        </FormGroup>
        
        <FormGroup>
          <label>Lieu</label>
          <StyledInput 
            value={formData.lieu}
            onChange={(e) => setFormData({...formData, lieu: e.target.value})}
            placeholder="Ex: Casablanca, Rabat..."
          />
        </FormGroup>
        
        <FormGroup>
          <label>Ville</label>
          <StyledInput 
            value={formData.ville}
            onChange={(e) => setFormData({...formData, ville: e.target.value})}
            placeholder="Casablanca"
          />
        </FormGroup>
        
        <FormGroup>
          <label>Salaire</label>
          <StyledInput 
            value={formData.salaire}
            onChange={(e) => setFormData({...formData, salaire: e.target.value})}
            placeholder="Ex: 3000 DH/mois"
          />
        </FormGroup>
        
        <FormGroup>
          <label>Type d'emploi</label>
          <Select 
            value={formData.type_emploi}
            onChange={(e) => setFormData({...formData, type_emploi: e.target.value})}
          >
            <option value="Flexible">Flexible</option>
            <option value="Weekend">Weekend</option>
            <option value="Soirée">Soirée</option>
            <option value="Temps partiel">Temps partiel</option>
            <option value="Temps plein">Temps plein</option>
          </Select>
        </FormGroup>
        
        <FormGroup>
          <label>Photo de l'offre</label>
          <ImageUpload onClick={() => document.getElementById('imageInput').click()}>
            <Upload size={24} />
            <p>Cliquez ou glissez une image</p>
            {formData.image_preview && (
              <img src={formData.image_preview} alt="Preview" />
            )}
            <input 
              id="imageInput"
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleImageChange}
            />
          </ImageUpload>
        </FormGroup>
        
        <ButtonGroup>
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button variant="primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Enregistrement...' : (offre ? 'Modifier' : 'Ajouter')}
          </Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
}

export default OffreModal;