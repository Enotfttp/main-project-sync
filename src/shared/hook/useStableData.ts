import { useRef } from "react";

export function useStableData<T>(data: T | undefined): T | undefined {
  const ref = useRef<T | undefined>(data);

  if (JSON.stringify(ref.current) !== JSON.stringify(data)) {
    ref.current = data;
  }

  return ref.current;
}
