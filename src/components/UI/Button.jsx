import styled from 'styled-components';

const BaseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: ${props => props.size === 'large' ? '14px 32px' : '10px 24px'};
  
  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PrimaryButton = styled(BaseButton)`
  background: linear-gradient(135deg, #FFC107, #F9D423);
  color: #1A1A1A;
  
  &:hover:not(:disabled) {
    box-shadow: 0 0 20px rgba(255, 193, 7, 0.4);
    transform: translateY(-1px);
  }
`;

const SecondaryButton = styled(BaseButton)`
  background: ${props => props.theme.purple.primary};
  color: white;
  
  &:hover:not(:disabled) {
    background: #7B3FCA;
  }
`;

const OutlineButton = styled(BaseButton)`
  background: transparent;
  border: 1px solid ${props => props.theme.border};
  color: ${props => props.theme.text.primary};
  
  &:hover:not(:disabled) {
    background: ${props => props.theme.surfaceHover};
    border-color: ${props => props.theme.yellow.primary};
    color: ${props => props.theme.yellow.primary};
  }
`;

export const Button = ({ variant = 'primary', children, ...props }) => {
  const variants = {
    primary: PrimaryButton,
    secondary: SecondaryButton,
    outline: OutlineButton,
  };
  const Component = variants[variant];
  return <Component {...props}>{children}</Component>;
};