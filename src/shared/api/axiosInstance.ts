import Axios, { AxiosRequestConfig } from "axios";

/** Прямые URL API (когда нет reverse proxy) */
const API_BY_STAND: Record<string, string> = {
  dev1: "https://ms-comc-service-package-mock.comc-dev1.innodev.local",
  dev2: "https://ms-comc-service-package-mock.comc-dev2.innodev.local",
  st01: "https://ms-comc-service-package-mock.comc-st01.innodev.local",
  st02: "https://ms-comc-service-package-mock.comc-st02.innodev.local",
  ift1: "https://ms-comc-service-package-mock.comc-ift1.test.vtb.ru",
};

/** Стенды, где API идёт через /api (reverse proxy на стенде) */
const STANDS_WITH_PROXY = ["dev1", "st01", "st02", "ift1"];

/** Стенды для Vite proxy: /api-{stand} → мок */
const VITE_PROXY_STANDS = ["dev1", "dev2", "st01", "st02", "ift1"] as const;

export const chooseServerUrl = () => {
  const origin = window.location.origin;
  const mode = import.meta.env.MODE;

  // localhost — Vite proxy /api-{stand} (обход SSL, stand из --mode)
  if (origin.includes("localhost") || origin.includes("127.0.0.1")) {
    const stand = (VITE_PROXY_STANDS as readonly string[]).includes(mode)
      ? mode
      : "st01";
    return `/api-${stand}`;
  }

  if (STANDS_WITH_PROXY.some((s) => origin.includes(s))) {
    return "/api";
  }

  if (origin.includes("dev2")) return API_BY_STAND.dev2;
  if (origin.includes("ift1")) return API_BY_STAND.ift1;
  if (origin.includes("dev1")) return API_BY_STAND.dev1;
  if (origin.includes("st01")) return API_BY_STAND.st01;
  if (origin.includes("st02")) return API_BY_STAND.st02;

  return API_BY_STAND.dev1;
};

const AXIOS_INSTANCE = Axios.create({
  baseURL: chooseServerUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

export const axiosInstance = <T>(config: AxiosRequestConfig): Promise<T> => {
  const source = Axios.CancelToken.source();

  const promise = AXIOS_INSTANCE({
    ...config,
    cancelToken: source.token,
  }).then(({ data }) => data);

  promise["cancel"] = () => {
    source.cancel("Query was cancelled");
  };

  return promise;
};

export default axiosInstance;
