import styled from 'styled-components';

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  background: ${props => props.theme.surface};
  border: 1px solid ${props => props.error ? props.theme.status?.error || '#FF4444' : props.theme.border};
  border-radius: 10px;
  color: ${props => props.theme.text.primary};
  font-size: 14px;
  font-family: 'Inter', sans-serif;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &::placeholder {
    color: ${props => props.theme.text.disabled};
  }
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.purple.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.isDark ? 'rgba(155, 89, 230, 0.2)' : 'rgba(155, 89, 230, 0.1)'};
  }
`;

export const InputLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.theme.text.primary};
`;

export const InputError = styled.span`
  display: block;
  margin-top: 6px;
  font-size: 12px;
  color: ${props => props.theme.status?.error || '#FF4444'};
`;