import styled from "styled-components";

export const LayoutSpinner = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  justify-content: center;
  padding: 50px;
  > * {
    flex: 0 0 auto;
    margin: 24px;
  }
`;
