package com.mock.bff;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.cert.X509Certificate;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/**
 * BFF: статика SPA + proxy /document и /artemis на мок.
 * По умолчанию: http://ms-comc-service-package-mock:8080 (тот же namespace).
 * Переопределение: MOCK_BASE_URL.
 */
public class BffServer {

    private static final String DEFAULT_MOCK_BASE = "http://ms-comc-service-package-mock:8080";

    private static String mockBaseFromHost(String host) {
        String override = System.getenv("MOCK_BASE_URL");
        if (override != null && !override.isBlank()) {
            return override.replaceFirst("/$", "");
        }
        return DEFAULT_MOCK_BASE;
    }
    private static final Set<String> REQUEST_RESTRICTED_HEADERS = Set.of(
        "connection", "content-length", "expect", "host", "upgrade", "transfer-encoding"
    );
    private static final Set<String> RESPONSE_RESTRICTED_HEADERS = Set.of(
        "connection", "content-length", "transfer-encoding", "upgrade", "keep-alive", "te", "trailer"
    );

    public static void main(String[] args) throws Exception {
        Path root = Path.of(System.getenv().getOrDefault("STATIC_ROOT", "dist"));
        if (!Files.isDirectory(root)) {
            System.err.println("Static root not found: " + root);
            System.exit(1);
        }

        var ssl = SSLContext.getInstance("TLS");
        ssl.init(null, new TrustManager[]{new X509TrustManager() {
            public void checkClientTrusted(X509Certificate[] c, String s) {}
            public void checkServerTrusted(X509Certificate[] c, String s) {}
            public X509Certificate[] getAcceptedIssuers() { return new X509Certificate[0]; }
        }}, new java.security.SecureRandom());

        var client = HttpClient.newBuilder()
            .sslContext(ssl)
            .connectTimeout(Duration.ofSeconds(5))
            .build();
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));

        var app = Javalin.create(cfg -> cfg.staticFiles.add(sc -> {
            sc.directory = root.toAbsolutePath().toString();
            sc.location = Location.EXTERNAL;
        }));
        app.get("/actuator/health", ctx -> ctx.contentType("application/json").result("{\"status\":\"UP\"}"));
        app.get("/actuator/mock-check", ctx -> {
            String customUrl = ctx.queryParam("url");
            if (customUrl != null && !customUrl.isBlank()) {
                String testUrl = customUrl.contains("/document") ? customUrl : customUrl.replaceFirst("/$", "") + "/document";
                try {
                    var req = HttpRequest.newBuilder().uri(URI.create(testUrl)).GET().timeout(Duration.ofSeconds(5)).build();
                    var resp = client.send(req, HttpResponse.BodyHandlers.ofString());
                    ctx.contentType("application/json").json(Map.of("url", testUrl, "status", "ok", "httpCode", resp.statusCode()));
                } catch (Exception e) {
                    ctx.contentType("application/json").json(Map.of("url", testUrl, "status", "error", "message", (e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName())));
                }
                return;
            }
            String base = mockBaseFromHost(null);
            String checkUrl = base.replaceFirst("/$", "") + "/document";
            try {
                var req = HttpRequest.newBuilder().uri(URI.create(checkUrl)).GET().timeout(Duration.ofSeconds(5)).build();
                var resp = client.send(req, HttpResponse.BodyHandlers.ofString());
                ctx.contentType("application/json").json(Map.of("url", checkUrl, "status", "ok", "httpCode", resp.statusCode()));
            } catch (Exception e) {
                ctx.contentType("application/json").json(Map.of("url", checkUrl, "status", "error", "message", (e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName())));
            }
        });
        app.get("/actuator/mock-config", ctx -> {
            String base = mockBaseFromHost(null);
            ctx.contentType("application/json").json(Map.of(
                "mockBase", base,
                "MOCK_BASE_URL", System.getenv("MOCK_BASE_URL") != null ? System.getenv("MOCK_BASE_URL") : "(default)"
            ));
        });
        app.get("/document", ctx -> proxySafe(ctx, client));
        app.get("/document/*", ctx -> proxySafe(ctx, client));
        app.post("/document", ctx -> proxySafe(ctx, client));
        app.post("/document/*", ctx -> proxySafe(ctx, client));
        app.patch("/document", ctx -> proxySafe(ctx, client));
        app.patch("/document/*", ctx -> proxySafe(ctx, client));
        app.delete("/document", ctx -> proxySafe(ctx, client));
        app.delete("/document/*", ctx -> proxySafe(ctx, client));
        app.get("/artemis", ctx -> proxySafe(ctx, client));
        app.get("/artemis/*", ctx -> proxySafe(ctx, client));
        app.post("/artemis", ctx -> proxySafe(ctx, client));
        app.post("/artemis/*", ctx -> proxySafe(ctx, client));
        app.put("/artemis", ctx -> proxySafe(ctx, client));
        app.put("/artemis/*", ctx -> proxySafe(ctx, client));
        app.delete("/artemis", ctx -> proxySafe(ctx, client));
        app.delete("/artemis/*", ctx -> proxySafe(ctx, client));

        // SPA fallback: index.html для GET; 404 только для API /document и /artemis (и их подпутей)
        app.error(404, ctx -> {
            String path = ctx.path();
            boolean isApiPath = path.equals("/document") || path.startsWith("/document/")
                || path.equals("/artemis") || path.startsWith("/artemis/");
            if ("GET".equals(ctx.method().name()) && !isApiPath) {
                ctx.contentType("text/html").result(Files.readString(root.resolve("index.html")));
            } else {
                ctx.status(404).result("Not found");
            }
        });

        app.start(port);
        System.out.println("BFF listening on port " + port);
    }

    private static void proxySafe(io.javalin.http.Context ctx, HttpClient client) {
        try { proxy(ctx, client); } catch (Exception e) {
            e.printStackTrace(); // в логи пода
            String msg = e.getMessage();
            if (msg == null || msg.isBlank()) msg = e.getClass().getSimpleName();
            ctx.status(502).result("Proxy error: " + msg);
        }
    }

    private static void proxy(io.javalin.http.Context ctx, HttpClient client) throws Exception {
        String host = ctx.header("X-Forwarded-Host");
        if (host == null || host.isBlank()) host = ctx.header("Host");
        String base = mockBaseFromHost(host);

        String uri = base + ctx.req().getRequestURI();
        var rb = HttpRequest.newBuilder().uri(URI.create(uri)).method(ctx.method().name(),
            ctx.body().isEmpty() ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(ctx.body()));

        ctx.headerMap().forEach((k, v) -> {
            if (REQUEST_RESTRICTED_HEADERS.contains(k.toLowerCase())) return;
            if (v != null && !v.isBlank()) rb.header(k, v);
        });
        // Host задаётся автоматически из URI, явная установка запрещена в Java HttpClient

        var resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
        resp.headers().map().forEach((k, v) -> {
            if (RESPONSE_RESTRICTED_HEADERS.contains(k.toLowerCase())) return;
            v.forEach(val -> ctx.header(k, val));
        });
        ctx.status(resp.statusCode()).result(resp.body());
    }
}