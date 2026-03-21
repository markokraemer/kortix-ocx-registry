export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Serve registry.json
    if (url.pathname === "/registry.json" || url.pathname === "/") {
      return new Response(registryJson, {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=60"
        }
      });
    }
    
    // Serve OCX config
    if (url.pathname === "/ocx.jsonc" || url.pathname === "/ocx.json") {
      return new Response(ocxJsonc, {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=60"
        }
      });
    }
    
    // CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS"
        }
      });
    }
    
    return new Response("Not Found", { status: 404 });
  }
};

const registryJson = JSON.stringify({
  "$schema": "https://registry.kortix.com/schema.json",
  "version": "1.0.0",
  "name": "kortix-ocx-registry",
  "description": "Kortix Marketplace - Skills for Kortix AI Agents. Tools are bundled in @kortix/kortix-oc core package.",
  "updated": "2026-03-09",
  "registryUrl": "https://registry.kortix.com",
  "repository": "https://github.com/kortix-ai/kortix-ocx-registry",
  "note": "Tools (web-search, show, etc.) are included in @kortix/kortix-oc core package. This registry contains optional installable skills.",
  "skills": []
}, null, 2);

const ocxJsonc = JSON.stringify({
  "$schema": "https://ocx.kdco.dev/schemas/ocx.json",
  "name": "kortix-ocx-registry",
  "description": "Kortix Marketplace - Skills for Kortix AI Agents",
  "registries": {
    "kortix": { "url": "https://registry.kortix.com" }
  }
}, null, 2);
