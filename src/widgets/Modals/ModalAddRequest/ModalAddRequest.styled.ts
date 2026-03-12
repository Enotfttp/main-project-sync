import { LIGHT_THEME } from "@admiral-ds/react-ui";
import styled from "styled-components";

const colors = LIGHT_THEME.color;

export const StyledActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid ${colors["Neutral/Neutral 40"]};
`;

export const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
  min-width: 0;
`;

export const StyledDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 10px;
  min-width: 0;
`;
