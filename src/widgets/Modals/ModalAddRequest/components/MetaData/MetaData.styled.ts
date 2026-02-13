import { Button, LIGHT_THEME, T } from "@admiral-ds/react-ui";
import styled from "styled-components";

const colors = LIGHT_THEME.color;

export const StyledDropDown = styled.div`
  padding: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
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

export const StyledDataContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background-color: ${colors["Neutral/Neutral 10"]};
  padding: 10px;
`;

export const ButtonAfterArrowDropDown = styled(Button)`
  float: right;
`;
