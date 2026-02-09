import { Link } from "react-router-dom";
import styled from "styled-components";

export const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 65px;
  height: 100px;
  background-color: #568e37;
  border-radius: 0 0 20px 30px;
  box-shadow: 0 0 20px #000;
`;

export const StyledLink = styled(Link)`
  text-decoration: none;
  color: #ffffff;
  font-size: 40px;
  letter-spacing: 3px;
  font-weight: 600;
`;
