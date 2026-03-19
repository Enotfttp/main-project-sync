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
 * BFF: статика SPA + proxy /document и /artemis на мок по Host.
 * URL мока строится из Host: https://ms-comc-service-package-mock.comc-{stand}.svc.cluster.local
 * (stand = dev2, ift1, dev1, st01, st02 — извлекается из Host). Без MOCK_BASE_URLS.
 */
public class BffServer {

    private static final String[] STANDS = {"dev2", "ift1", "dev1", "st01", "st02"};
    private static final String MOCK_BASE = "https://ms-comc-service-package-mock.comc-";
    private static final String MOCK_SUFFIX = ".svc.cluster.local";
    private static final Set<String> RESTRICTED_HEADERS = Set.of("connection", "content-length", "expect", "host", "upgrade");

    /** Извлекает stand из Host и возвращает base URL мока в K8s. */
    private static String mockBaseFromHost(String host) {
        if (host == null || host.isBlank()) return MOCK_BASE + "dev2" + MOCK_SUFFIX;
        String stand = java.util.Arrays.stream(STANDS)
            .filter(host::contains)
            .findFirst()
            .orElse("dev2");
        return MOCK_BASE + stand + MOCK_SUFFIX;
    }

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
            Map<String, String> result = new LinkedHashMap<>();
            for (String stand : STANDS) {
                String checkUrl = MOCK_BASE + stand + MOCK_SUFFIX + "/document";
                try {
                    var req = HttpRequest.newBuilder().uri(URI.create(checkUrl)).GET()
                        .timeout(Duration.ofSeconds(5)).build();
                    var resp = client.send(req, HttpResponse.BodyHandlers.ofString());
                    result.put(stand, resp.statusCode() >= 200 && resp.statusCode() < 400 ? "ok" : "HTTP " + resp.statusCode());
                } catch (Exception e) {
                    result.put(stand, "error: " + e.getClass().getSimpleName() + " - " + e.getMessage());
                }
            }
            ctx.contentType("application/json").json(result);
        });
        app.get("/document", ctx -> proxySafe(ctx, client));
        app.get("/document/*", ctx -> proxySafe(ctx, client));
        app.post("/document", ctx -> proxySafe(ctx, client));
        app.post("/document/*", ctx -> proxySafe(ctx, client));
        app.put("/document", ctx -> proxySafe(ctx, client));
        app.put("/document/*", ctx -> proxySafe(ctx, client));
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
            if (RESTRICTED_HEADERS.contains(k.toLowerCase())) return;
            if (v != null && !v.isBlank()) rb.header(k, v);

        });

        var resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
        resp.headers().map().forEach((k, v) -> v.forEach(val -> ctx.header(k, val)));
        ctx.status(resp.statusCode()).result(resp.body());
    }
}
