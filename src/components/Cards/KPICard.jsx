import styled from 'styled-components';
import { Card } from '../UI/Card';

const StyledCard = styled(Card)`
  text-align: center;
  
  .icon {
    font-size: 32px;
    margin-bottom: 12px;
  }
  
  .value {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  
  .label {
    color: ${props => props.theme.text.secondary};
    font-size: 14px;
  }
`;

export const KPICard = ({ icon, value, label }) => {
  return (
    <StyledCard>
      <div className="icon">{icon}</div>
      <div className="value">{value}</div>
      <div className="label">{label}</div>
    </StyledCard>
  );
};