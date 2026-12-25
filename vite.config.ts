import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

type ApiModule = Record<string, ((request: Request) => Promise<Response>) | undefined>;

/** Runs the Vercel functions in api/ inside `npm run dev`. */
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        const name = /^\/api\/([a-z]+)$/.exec(url.pathname)?.[1];
        if (!name) return next();
        try {
          const module = (await server.ssrLoadModule(`/api/${name}.ts`)) as ApiModule;
          const method = req.method ?? 'GET';
          const handler = module[method];
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const response = handler
            ? await handler(
                new Request(url, {
                  method,
                  headers: Object.entries(req.headers).map(([k, v]) => [k, String(v)] as [string, string]),
                  body: chunks.length ? Buffer.concat(chunks) : undefined,
                })
              )
            : new Response(null, { status: 405 });
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => {
  if (command === 'serve') {
    for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), ''))) process.env[key] ??= value;
  }
  return {
    plugins: [react(), localApi()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  };
});
