import {
  NOTIFICATION_MOTION_MS,
  StyledNotificationMotion,
  StyledNotificationStack,
} from "./NotificationRestApi.styled";
import { useNotificationStore } from "../model/notificationStore";
import { Notification } from "@shared/ui";
import * as React from "react";

export const NotificationRestApi = () => {
  const notifications = useNotificationStore((s) => s.notifications);
  const remove = useNotificationStore((s) => s.remove);
  const [leavingIds, setLeavingIds] = React.useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const timeoutsRef = React.useRef<
    Record<string, ReturnType<typeof setTimeout>>
  >({});
  const leavingRef = React.useRef(leavingIds);
  leavingRef.current = leavingIds;

  const dismiss = React.useCallback(
    (id: string) => {
      if (leavingRef.current.has(id)) return;

      const timeoutId = timeoutsRef.current[id];
      if (timeoutId) {
        clearTimeout(timeoutId);
        delete timeoutsRef.current[id];
      }

      setLeavingIds((current) => new Set(current).add(id));
      timeoutsRef.current[id] = setTimeout(() => {
        delete timeoutsRef.current[id];
        remove(id);
        setLeavingIds((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
      }, NOTIFICATION_MOTION_MS);
    },
    [remove],
  );

  React.useEffect(() => {
    notifications.forEach((n) => {
      if (timeoutsRef.current[n.id] || leavingRef.current.has(n.id)) return;

      timeoutsRef.current[n.id] = setTimeout(() => {
        delete timeoutsRef.current[n.id];
        dismiss(n.id);
      }, 8000);
    });
  }, [notifications, dismiss]);

  React.useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => {
      Object.values(timeouts).forEach(clearTimeout);
    };
  }, []);

  if (!notifications.length) return null;

  return (
    <StyledNotificationStack>
      {notifications.map((n) => (
        <StyledNotificationMotion key={n.id} $leaving={leavingIds.has(n.id)}>
          <Notification
            status={n.status}
            title={n.title}
            body={n.body}
            isClosable
            displayStatusIcon
            onClick={() => dismiss(n.id)}
            onClose={() => dismiss(n.id)}
          />
        </StyledNotificationMotion>
      ))}
    </StyledNotificationStack>
  );
};
