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

export const StyledAddActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-start;
  padding-top: 16px;
  border-top: 1px solid ${colors["Neutral/Neutral 40"]};
`;

export const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

export const StyledDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 10px;
`;

export const StyledMessageContainer = styled.div`
  margin-top: 20px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 15px;
  border: 1px solid ${colors["Neutral/Neutral 30"]};
  border-radius: 4px;
`;

export const StyledBlockBtnContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  & > div {
    display: flex;
    gap: 20px;
  }
`;
