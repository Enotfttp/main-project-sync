import { useDebounceGlobalLoader } from "./useDebounceLoader";
import { Loader } from "@shared/ui";

export const GlobalLoader = () => {
  const isShowLoader = useDebounceGlobalLoader();

  if (!isShowLoader) return null;

  return <Loader />;
};
