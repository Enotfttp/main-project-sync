import express from "express";
import path from "path";
import { createProxyMiddleware } from "http-proxy-middleware";
import { fileURLToPath } from "url";

const PORT = 8080;
const __dirname = path.dirname(fileURLToPath());

const HOSTS = {
  dev1: "https://ms-comc-service-package-mock.comc-dev1.innodev.local",
  dev2: "https://ms-comc-service-package-mock.comc-dev2.innodev.local",
  st01: "https://ms-comc-service-package-mock.comc-st01.innodev.local",
  st02: "https://ms-comc-service-package-mock.comc-st02.innodev.local",
  ift1: "https://ms-comc-service-package-mock.comc-ift1.test.vtb.ru",
};

const DEFAULT_HOST =
  "https://ms-comc-service-package-mock.comc-dev1.innodev.local";

function getMockUrl(host) {
  if (!host) return DEFAULT_HOST;

  return Object.values(HOSTS).find((key) => host.includes(key));
}

const proxyOptions = {
  target: DEFAULT_HOST,
  router: (req) => getMockUrl(req.headers.host),
  changeOrigin: true,
  secure: false,
};

const app = express();

app.use("/documents", createProxyMiddleware(proxyOptions));
app.use("/artemis", createProxyMiddleware(proxyOptions));

app.use(express.static(path.join(__dirname, "../dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});

app.listen(PORT, "0.0.0.0", (err) => {
  if (error) {
    console.error(`BFF server is error: `, err);
  } else {
  }
  console.error(`BFF server listening on port ${PORT}`);
});
