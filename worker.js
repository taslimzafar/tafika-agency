export default {
  async fetch(request, env) {
    const result = (status) =>
      Response.json({ saved: status === 201 }, { status });
    const url = new URL(request.url);
    if (url.pathname != "/api/inquiries") return result(404);
    if (request.method !== "POST") return result(405);
    if (
      request.headers.get("origin") !== url.origin ||
      request.headers.get("content-type") !== "application/json"
    )
      return result(403);
    if (
      !request.headers.get("content-length") ||
      Number(request.headers.get("content-length")) > 16000
    )
      return result(413);
    try {
      const raw = await request.json(),
        entry = {};
      for (const [key, max] of Object.entries({
        name: 90,
        email: 200,
        service: 100,
        budget: 80,
        timeline: 80,
        brief: 2000,
      })) {
        const value = raw[key]?.trim();
        if (!value || value.length > max) return result(400);
        entry[key] = value;
      }
      if (
        entry.brief.length < 10 ||
        !/^\S+@[^@\s]+\.[^@\s]+$/.test(entry.email)
      )
        return result(400);
      const key =
        "lead:" + new Date().toISOString() + ":" + crypto.randomUUID();
      await env.INBOX.put(key, JSON.stringify(entry), {
        expirationTtl: 7776000,
      });
      return result(201);
    } catch (e) {
      return result(
        e instanceof SyntaxError || e instanceof TypeError ? 400 : 503,
      );
    }
  },
};
