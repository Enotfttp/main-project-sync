import { T } from "@admiral-ds/react-ui";
import styled from "styled-components";

export const Layout = styled.section`
  display: grid;
  grid-template-areas:
    "title title"
    "chart legend"
    "total .";
  grid-template-columns: auto auto;
  align-items: center;
  justify-content: center;
  column-gap: 40px;
  row-gap: 8px;
`;

export const Charts = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
`;

export const Title = styled(T)`
  grid-area: title;
  max-width: 320px;
  margin: 0 auto 8px;
  text-align: center;
`;

export const ChartSvg = styled.svg`
  grid-area: chart;
  overflow: visible;

  path {
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  text {
    font-family: inherit;
    font-size: 18px;
    font-weight: 600;
    pointer-events: none;
    fill: #fff;
  }
`;

export const Legend = styled.ul`
  grid-area: legend;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const LegendItem = styled.li<{ $dimmed: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  color: ${({ theme }) => theme.color["Neutral/Neutral 90"]};
  opacity: ${({ $dimmed }) => ($dimmed ? 0.4 : 1)};
`;

export const Swatch = styled.span<{ $color: string }>`
  width: 14px;
  height: 14px;
  flex: none;
  background: ${({ $color }) => $color};
`;

export const Total = styled.p`
  grid-area: total;
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 20px;
  color: ${({ theme }) => theme.color["Neutral/Neutral 90"]};
`;
