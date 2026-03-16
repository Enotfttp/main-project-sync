import styled from "styled-components";

export const StyledFieldsBlock = styled.div`
  display: flex;
  gap: 20px;
  height: 600px;
  flex-wrap: wrap;
  overflow-y: auto;
  & > div {
    flex: 1 0 40%;
  }
`;
export const StyledBtnBlock = styled.div`
  display: flex;
  margin-top: 20px;
  gap: 20px;
  float: right;
`;
