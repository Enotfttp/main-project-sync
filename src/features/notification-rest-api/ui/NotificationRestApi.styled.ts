import styled, { keyframes } from "styled-components";

export const NOTIFICATION_MOTION_MS = 300;

const slideInAnimation = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const slideOutAnimation = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

export const StyledNotificationStack = styled.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  margin: 20px;
  z-index: 1000;
  width: 15%;
  overflow: hidden auto;
  max-height: calc(100vh - 40px);
  scroll-behavior: smooth;
  padding: 4px;
  scrollbar-width: thin;
`;

export const StyledNotificationMotion = styled.div<{ $leaving: boolean }>`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  margin: 10px 0;
  animation: ${({ $leaving }) =>
      $leaving ? slideOutAnimation : slideInAnimation}
    ${NOTIFICATION_MOTION_MS}ms ease-out forwards;
  pointer-events: ${({ $leaving }) => ($leaving ? "none" : "auto")};
`;
