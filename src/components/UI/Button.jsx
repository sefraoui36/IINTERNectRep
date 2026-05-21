// src/components/UI/Button.jsx
import styled from 'styled-components';

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: ${props => props.size === 'small' ? '6px 12px' : '10px 20px'};
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: ${props => props.size === 'small' ? '12px' : '14px'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  
  ${props => {
    switch(props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #FFC107, #F9D423);
          color: #0A0A0F;
          &:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
          }
        `;
      case 'outline':
        return `
          background: transparent;
          border: 1px solid ${props.theme?.border || '#2a292f'};
          color: ${props.theme?.text?.primary || '#e4e1e9'};
          &:hover:not(:disabled) {
            border-color: #9B59E6;
            background: rgba(155, 89, 230, 0.1);
          }
        `;
      case 'text':
        return `
          background: transparent;
          color: #9B59E6;
          padding: 8px 12px;
          &:hover:not(:disabled) {
            background: rgba(155, 89, 230, 0.1);
          }
        `;
      default:
        return `
          background: ${props.theme?.surface || '#1f1f25'};
          border: 1px solid ${props.theme?.border || '#2a292f'};
          color: ${props.theme?.text?.primary || '#e4e1e9'};
          &:hover:not(:disabled) {
            background: ${props.theme?.surfaceHover || '#252542'};
          }
        `;
    }
  }}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Button = ({ children, variant = 'default', size = 'medium', onClick, disabled, type = 'button', ...props }) => {
  return (
    <StyledButton 
      variant={variant} 
      size={size}
      onClick={onClick} 
      disabled={disabled} 
      type={type}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;