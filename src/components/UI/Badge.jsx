import styled from 'styled-components';

const badges = {
  yellow: { bg: '#FFC107', color: '#0A0A0F' },
  purple: { bg: '#9B59E6', color: 'white' },
  green: { bg: '#00C853', color: 'white' },
  red: { bg: '#FF4444', color: 'white' },
  gray: { bg: '#1A1A2E', color: '#A1A1AA' },
};

const StyledBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => badges[props.variant]?.bg || badges.gray.bg};
  color: ${props => badges[props.variant]?.color || badges.gray.color};
  white-space: nowrap;
`;

export const Badge = ({ variant = 'yellow', children }) => {
  return <StyledBadge variant={variant}>{children}</StyledBadge>;
};