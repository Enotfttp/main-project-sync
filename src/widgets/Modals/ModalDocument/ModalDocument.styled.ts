import styled from "styled-components";

export const StyledFieldsBlock = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  & > div {
    flex: 1 0 40%;
  }
`;

export const StyledBtnBlock = styled.div`
  display: flex;
  margin-top: 30px;
  gap: 20px;
  float: right;
`;
