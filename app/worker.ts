import { DurableObject } from "cloudflare:workers";

const CONTAINER_PORT = 8080;
const CONTAINER_NAME = "site";

interface Env {
  SITE_CONTAINER: DurableObjectNamespace<SiteContainer>;
}

export class SiteContainer extends DurableObject<Env> {
  async fetch(request: Request): Promise<Response> {
    const container = this.ctx.container;

    if (!container) {
      return new Response("Container is not configured", { status: 503 });
    }

    const image = container.images.site;

    if (!image) {
      return new Response("Container image is not configured", { status: 503 });
    }

    if (!container.running) {
      container.start({
        image,
        instance: "lite",
      });

      let ready = false;
      for (let attempt = 0; attempt < 20 && !ready; attempt += 1) {
        try {
          ready = (await container.getTcpPort(CONTAINER_PORT).fetch("http://container/health")).ok;
        } catch {
          await new Promise((resolve) => setTimeout(resolve, 250));
        }
      }

      if (!ready) {
        return new Response("Container did not become ready", { status: 503 });
      }
    }

    const url = new URL(request.url);
    url.protocol = "http:";
    url.hostname = "container";
    url.port = String(CONTAINER_PORT);

    const forwarded = new Request(url, request);
    forwarded.headers.delete("host");

    return container.getTcpPort(CONTAINER_PORT).fetch(forwarded);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return env.SITE_CONTAINER.getByName(CONTAINER_NAME).fetch(request);
  },
};
