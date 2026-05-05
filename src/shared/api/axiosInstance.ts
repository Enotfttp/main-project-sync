import Axios, { AxiosRequestConfig } from "axios";

const API_BY_STAND: Record<string, string> = {
  dev1: "https://ms-comc-service-package-mock.comc-dev1.innodev.local",
  dev2: "https://ms-comc-service-package-mock.comc-dev2.innodev.local",
  st01: "https://ms-comc-service-package-mock.comc-st01.innodev.local",
  st02: "https://ms-comc-service-package-mock.comc-st02.innodev.local",
  ift1: "https://ms-comc-service-package-mock.comc-ift1.test.vtb.ru",
};

export const chooseServerUrl = () => {
  const origin = window.location.origin;

  if (origin.includes("localhost") || origin.includes("127.0.0.1")) {
    return API_BY_STAND.st02;
  }
  return "";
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
    ...(config.signal ? {} : { cancelToken: source.token }),
  }).then(({ data }) => data);

  promise["cancel"] = () => {
    source.cancel("Query was cancelled");
  };

  return promise;
};

export default axiosInstance;
