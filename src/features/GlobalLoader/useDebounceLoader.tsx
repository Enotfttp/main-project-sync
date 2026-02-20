import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const useDebounceGlobalLoader = (delay = 300) => {
  const [isShowLoader, setIsShowLoader] = useState(false);

  const isFetching = useIsFetching();
  const isMutating = useIsMutating();

  const isLoading = isFetching > 0 || isMutating > 0;

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isLoading) {
      timeout = setTimeout(() => setIsShowLoader(true), delay);
    } else {
      setIsShowLoader(false);
    }

    return () => clearInterval(timeout);
  }, [isLoading, delay]);

  return isShowLoader;
};
