const WAYS = ["translation", "interfaces", "glossary", "financial", "moral"];

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== "/api/survey") return env.ASSETS.fetch(request);
    if (request.method !== "POST")
      return new Response(null, { status: 405, headers: { Allow: "POST" } });

    const go = (path) =>
      new Response(null, { status: 303, headers: { Location: path } });
    try {
      const { success } = await env.LIMITER.limit({
        key: request.headers.get("cf-connecting-ip") ?? "",
      });
      if (!success) return go("/survey/#error");

      const form = await request.formData();
      const text = (name, max) =>
        String(form.get(name) ?? "")
          .trim()
          .slice(0, max) || null;

      // hidden field
      if (text("website", 1)) return go("/survey/thanks/");

      const ways = WAYS.filter((way) => form.getAll("ways").includes(way));
      const experience = text("experience", 2000);
      const suggestions = text("suggestions", 2000);
      const email = text("email", 254);
      if (!ways.length && !experience && !suggestions)
        return go("/survey/#empty");

      await env.DB.prepare(
        "INSERT INTO responses (ways, experience, suggestions, email) VALUES (?, ?, ?, ?)",
      )
        .bind(JSON.stringify(ways), experience, suggestions, email)
        .run();
      return go("/survey/thanks/");
    } catch (error) {
      console.error(error);
      return go("/survey/#error");
    }
  },
};
