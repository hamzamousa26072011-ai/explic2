// Cloudflare Workers entry for explic.online.
// Static files (dist/) are served by Workers Assets; /api/* (and a few
// server-generated files) run through the existing Express app in server.ts,
// matching how vercel.json sent /api/* to api/index.ts on Vercel.
import { httpServerHandler } from "cloudflare:node";

// server.ts only skips its own app.listen() when VERCEL is set.
process.env.VERCEL = process.env.VERCEL || "cloudflare";

const PORT = 8080;
const { default: app } = await import("../server.ts");
app.listen(PORT);

export default httpServerHandler({ port: PORT });
