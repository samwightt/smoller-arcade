import { routePartykitRequest } from "partyserver";

// Cloudflare needs Durable Object classes exported from the Worker's entry module.
export { Room } from "server";

export default {
  // Serves rooms at /parties/room/:name. Static assets are served before this runs.
  async fetch(request, env) {
    return (await routePartykitRequest(request, env)) ?? new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
