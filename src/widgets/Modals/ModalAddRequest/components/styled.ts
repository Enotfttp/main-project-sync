import { Button, LIGHT_THEME, T } from "@admiral-ds/react-ui";
import styled from "styled-components";

const colors = LIGHT_THEME.color;

export const StyledDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 10px;
`;

export const StyledDropDown = styled.div`
  padding: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
`;

export const StyledFieldsBlock = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const StyledBankContainer = styled.div`
  margin-top: 15px;
  padding-left: 10px;
`;

export const StyledSubContainer = styled.div`
  margin-top: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 2px 0 2px 10px;
`;

export const StyledScheduleContainer = styled.div`
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed ${colors["Neutral/Neutral 50"]};
  display: grid;
  grid-template-columns: 90% 1fr;
  gap: 10px;
`;

export const StyledScheduleContainerFields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 10px;
  align-items: end;
`;

export const StyledScheduleContainerBtn = styled.div`
  display: flex;
  //align-items: start;
  justify-content: flex-end;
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

export const ButtonAfterArrowDropDown = styled(Button)`
  float: right;
`;
