import styled from 'styled-components';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { Button } from '../UI/Button';
import { Badge } from '../UI/Badge';
import { Card } from '../UI/Card';

const StyledCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  
  .badge {
    margin-bottom: 16px;
  }
  
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .company {
    color: ${props => props.theme.text.secondary};
    font-size: 14px;
    margin-bottom: 12px;
  }
  
  .details {
    display: flex;
    gap: 16px;
    margin-bottom: 16px;
    color: ${props => props.theme.text.secondary};
    font-size: 13px;
    
    span {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }
  
  .description {
    color: ${props => props.theme.text.secondary};
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 20px;
    flex: 1;
  }
  
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid ${props => props.theme.dark.border};
  }
  
  .salary {
    color: ${props => props.theme.yellow.primary};
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

export const OffreCard = ({ 
  id,
  title, 
  company, 
  location, 
  type, 
  salary, 
  description,
  badge,
  onPostuler 
}) => {
  return (
    <StyledCard>
      <div className="badge">
        <Badge variant="yellow">{badge || 'Étudiant'}</Badge>
      </div>
      <h3>{title}</h3>
      <div className="company">{company}</div>
      <div className="details">
        <span><MapPin size={14} /> {location}</span>
        <span><Clock size={14} /> {type}</span>
      </div>
      <div className="description">
        {description}
      </div>
      <div className="footer">
        <span className="salary"><DollarSign size={16} /> {salary}</span>
        <Button size="small" onClick={() => onPostuler?.(id)}>Postuler</Button>
      </div>
    </StyledCard>
  );
};