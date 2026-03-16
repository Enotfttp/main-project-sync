import Axios, { AxiosRequestConfig } from "axios";

export const chooseServerUrl = () => {
  const currentPath = window.location.origin;
  console.log("currentPath: ", currentPath);
  if (currentPath.includes("dev1")) {
    return "https://ms-comc-service-package-mock.comc-dev1.innodev.local";
  }
  if (currentPath.includes("dev2")) {
    return "https://ms-comc-service-package-mock.comc-dev2.innodev.local";
  }
  if (currentPath.includes("st01")) {
    return "https://ms-comc-service-package-mock.comc-st01.innodev.local";
  }
  if (currentPath.includes("st02")) {
    return "https://ms-comc-service-package-mock.comc-st02.innodev.local";
  }
  if (currentPath.includes("ift")) {
    return "https://ms-comc-service-package-mock.comc-ift.innodev.local";
  }

  return "https://ms-comc-service-package-mock.comc-dev1.innodev.local";
  // return "http://localhost:8090";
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
