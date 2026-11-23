const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function setupProxy(app) {
  app.use(
    "/api/leetcode",
    createProxyMiddleware({
      target: "https://leetcode.com",
      changeOrigin: true,
      pathRewrite: { "^/api/leetcode": "/graphql" },
      onProxyReq: (proxyReq) => {
        proxyReq.setHeader("Referer", "https://leetcode.com/");
        proxyReq.setHeader("User-Agent", "Mozilla/5.0 portfolio-leetcode-stats");
      },
    }),
  );
};
