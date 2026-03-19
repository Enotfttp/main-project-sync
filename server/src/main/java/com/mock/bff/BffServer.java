package com.mock.bff;

import io.javalin.Javalin;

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

/**
 * BFF: статика SPA + proxy /document и /artemis на мок по Host.
 */
public class BffServer {

    private static final String[] STANDS = {"dev2", "ift1", "dev1", "st01", "st02"};
    private static final String[] MOCKS = {
             "https://ms-comc-service-package-mock.comc-dev1.innodev.local",
        "https://ms-comc-service-package-mock.comc-dev2.innodev.local",
           "https://ms-comc-service-package-mock.comc-st01.innodev.local",
                "https://ms-comc-service-package-mock.comc-st02.innodev.local",
        "https://ms-comc-service-package-mock.comc-ift1.test.vtb.ru",
     
    };
    private static final String DEFAULT = MOCKS[0];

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

        var client = HttpClient.newBuilder().sslContext(ssl).build();
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));

        var app = Javalin.create(cfg -> cfg.staticFiles.add(sc -> {
                    sc.directory = root.toAbsolutePath().toString();
                    sc.location = io.javalin.config.Location.EXTERNAL;
                }))
                .get("/actuator/health", ctx -> ctx.contentType("application/json").result("{\"status\":\"UP\"}"))
                .addHandler(io.javalin.http.HandlerType.GET, "/document", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.GET, "/document/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.POST, "/document", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.POST, "/document/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.PUT, "/document", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.PUT, "/document/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.DELETE, "/document", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.DELETE, "/document/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.GET, "/artemis", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.GET, "/artemis/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.POST, "/artemis", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.POST, "/artemis/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.PUT, "/artemis", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.PUT, "/artemis/*", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.DELETE, "/artemis", ctx -> proxySafe(ctx, client))
                .addHandler(io.javalin.http.HandlerType.DELETE, "/artemis/*", ctx -> proxySafe(ctx, client));

        // SPA fallback
        app.error(404, (ctx, t) -> {
            if ("GET".equals(ctx.method().name()) && !ctx.path().startsWith("/document") && !ctx.path().startsWith("/artemis")) {
                ctx.contentType("text/html").result(Files.readString(root.resolve("index.html")));
            } else {
                ctx.status(404).result("Not found");
            }
        });

        app.start(port);
        System.out.println("BFF listening on port " + port);
    }

    private static void proxySafe(io.javalin.http.Context ctx, HttpClient client) {
        try { proxy(ctx, client); } catch (Exception e) { ctx.status(502).result("Proxy error: " + e.getMessage()); }
    }

    private static void proxy(io.javalin.http.Context ctx, HttpClient client) throws Exception {
        String host = ctx.header("Host");
        String base = host == null ? DEFAULT : java.util.stream.IntStream.range(0, STANDS.length)
                .filter(i -> host.contains(STANDS[i]))
                .mapToObj(i -> MOCKS[i])
                .findFirst()
                .orElse(DEFAULT);

        String uri = base + ctx.req().getRequestURI();
        var rb = HttpRequest.newBuilder().uri(URI.create(uri)).method(ctx.method().name(),
                ctx.body().isEmpty() ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(ctx.body()));

        ctx.headerMap().forEach((k, v) -> {
            if (!k.equalsIgnoreCase("Host") && !k.equalsIgnoreCase("Connection")) rb.header(k, v);
        });
        rb.header("Host", URI.create(base).getHost());

        var resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
        resp.headers().map().forEach((k, v) -> v.forEach(val -> ctx.header(k, val)));
        ctx.status(resp.statusCode()).result(resp.body());
    }
}
