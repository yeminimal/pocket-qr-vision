import server from "./server";

// Nitro's Vercel preset otherwise falls back to its index.html template, which ships an empty #root
// and a dead module script. Routing every page through the TanStack server entry restores SSR output.
export default function renderer({ req }: { req: Request }) {
  return server.fetch(req, {}, {});
}
