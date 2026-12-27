import handler from "./worker.js";
import { mkdir, writeFile } from "node:fs/promises";
export default {
  server: {
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.wrangler/**"],
    },
  },
  plugins: [
    {
      name: "local-inbox",
      configureServer(server) {
        server.middlewares.use("/api/inquiries", async (req, res) => {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const response = await handler.fetch(
            new Request("http://" + req.headers.host + "/api/inquiries", {
              method: req.method,
              headers: req.headers,
              body: req.method === "POST" ? Buffer.concat(chunks) : undefined,
            }),
            {
              INBOX: {
                async put(key, value) {
                  await mkdir(".wrangler", { recursive: true });
                  await writeFile(
                    ".wrangler/" + key.replaceAll(":", "-") + ".json",
                    value,
                  );
                },
              },
            },
          );
          res.writeHead(response.status, {
            "Content-Type": "application/json",
          });
          res.end(await response.text());
        });
      },
    },
  ],
};
