import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: "bancakan-directory-index",
      configureServer(server) {
        // Cloudflare Pages serves directory indexes before the SPA. Vite doesn't.
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url!, "http://localhost");
          if (url.pathname === "/bancakan") {
            res.writeHead(302, { Location: `/bancakan/${url.search}` });
            return res.end();
          }
          if (url.pathname === "/bancakan/") req.url = `/bancakan/index.html${url.search}`;
          next();
        });
      },
    },
    reactRouter(),
  ],
});
