import { LIGHT_THEME, T } from "@admiral-ds/react-ui";
import styled from "styled-components";

const colors = LIGHT_THEME.color;

export const StyledDropDown = styled.div`
  padding: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
`;

export const StyledFieldsBlock = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StyledTDropDown = styled(T).attrs<{ required: boolean }>({})<{
  required: boolean;
}>`
  display: flex;
  justify-content: flex-start;
  float: left;
  ${({ required }) =>
    required &&
    `
    ::after {
    content: "*";
    padding-left: 5px;
    color: ${colors["Special/Dark Static Error 60"]};
}`}
`;

export const StyledAddActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-start;
  padding-top: 16px;
  border-top: 1px solid ${colors["Neutral/Neutral 40"]};
`;

export const StyledMessageContainer = styled.div`
  margin-top: 20px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 15px;
  border: 1px solid ${colors["Neutral/Neutral 30"]};
  border-radius: 4px;
  min-width: 0;
`;

export const StyledBlockBtnContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  & > div {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
