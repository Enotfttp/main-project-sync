import { checkOverflow, Tooltip } from "@admiral-ds/react-ui";
import { FC, useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";

const CellText = styled.div<{
  $cellAlign?: "left" | "right";
  $withTooltip: boolean;
}>`
  display: block;
  width: 100%;
  margin: 2px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${({ $cellAlign }) => $cellAlign === "right" && "text-align: right;"}
  ${({ $withTooltip }) => $withTooltip && "cursor: pointer;"}
`;

interface OverflowCellProps {
  value: string;
  cellAlign?: "left" | "right";
}

export const OverflowCell: FC<OverflowCellProps> = ({ value, cellAlign }) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [visible, setVisible] = useState(false);
  const withTooltip = overflow && visible && Boolean(value);

  useLayoutEffect(() => {
    const element = textRef.current;
    if (element && checkOverflow(element) !== overflow) {
      setOverflow(checkOverflow(element));
    }
  }, [overflow, value, visible]);

  return (
    <>
      <CellText
        ref={textRef}
        $cellAlign={cellAlign}
        $withTooltip={withTooltip}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {value}
      </CellText>
      {withTooltip && (
        <Tooltip targetElement={textRef.current} renderContent={() => value} />
      )}
    </>
  );
};
