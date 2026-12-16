export default {
  async fetch(_request: Request): Promise<Response> {
    return new Response("UCodeServer is running\n", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    })
  },
}
