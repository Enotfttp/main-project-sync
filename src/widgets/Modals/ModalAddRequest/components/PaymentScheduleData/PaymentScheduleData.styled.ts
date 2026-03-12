import { LIGHT_THEME, T } from "@admiral-ds/react-ui";
import styled from "styled-components";

const colors = LIGHT_THEME.color;

export const StyledDropDown = styled.div`
  padding: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
`;

export const StyledScheduleContainer = styled.div`
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed ${colors["Neutral/Neutral 50"]};
  display: grid;
  grid-template-columns: 90% 1fr;
  gap: 10px;
  min-width: 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StyledScheduleContainerFields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 10px;
  align-items: end;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const StyledScheduleContainerBtn = styled.div`
  display: flex;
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
