import { Tag } from "@admiral-ds/react-ui";
import styled from "styled-components";

export const ReportTag = styled(Tag)`
  height: 30px;
  text-align: left;

  & > span {
    flex: 1;
    min-width: 0;
  }
`;
