import styled from 'styled-components';
import { MapPin, Users } from 'lucide-react';
import { Button } from '../UI/Button';
import { Card } from '../UI/Card';

const StyledCard = styled(Card)`
  display: flex;
  gap: 16px;
  
  .date-box {
    min-width: 70px;
    text-align: center;
    padding: 12px;
    background: ${props => props.theme.dark.background};
    border-radius: 12px;
    
    .day {
      font-size: 24px;
      font-weight: 700;
      color: ${props => props.theme.yellow.primary};
    }
    
    .month {
      font-size: 12px;
      color: ${props => props.theme.text.secondary};
    }
  }
  
  .details {
    flex: 1;
    
    h3 {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    
    .info {
      color: ${props => props.theme.text.secondary};
      font-size: 14px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    
    .participants {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
      
      .avatars {
        display: flex;
        
        .avatar {
          width: 28px;
          height: 28px;
          background: ${props => props.theme.purple.light};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          margin-left: -8px;
          border: 2px solid ${props => props.theme.dark.surface};
          
          &:first-child {
            margin-left: 0;
          }
        }
      }
      
      .count {
        font-size: 12px;
        color: ${props => props.theme.text.secondary};
      }
    }
    
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 12px;
    }
  }
`;

export const EventCard = ({ 
  id,
  title, 
  date, 
  location, 
  participants, 
  maxParticipants,
  onSinscrire 
}) => {
  const day = new Date(date).getDate();
  const month = new Date(date).toLocaleString('fr', { month: 'short' }).toUpperCase();
  const percentage = Math.round((participants / maxParticipants) * 100);
  const isFull = participants >= maxParticipants;
  
  return (
    <StyledCard>
      <div className="date-box">
        <div className="day">{day}</div>
        <div className="month">{month}</div>
      </div>
      <div className="details">
        <h3>{title}</h3>
        <div className="info"><MapPin size={14} /> {location}</div>
        <div className="participants">
          <div className="avatars">
            <div className="avatar">👤</div>
            <div className="avatar">👤</div>
            <div className="avatar">👤</div>
          </div>
          <div className="count"><Users size={14} /> {participants} participants</div>
        </div>
        <div className="footer">
          {!isFull ? (
            <Button size="small" variant="secondary" onClick={() => onSinscrire?.(id)}>
              S'inscrire
            </Button>
          ) : (
            <span style={{ color: '#FF4444', fontSize: 14 }}>Complet</span>
          )}
          <span style={{ fontSize: 12, color: '#A1A1AA' }}>
            {percentage}% rempli
          </span>
        </div>
      </div>
    </StyledCard>
  );
};