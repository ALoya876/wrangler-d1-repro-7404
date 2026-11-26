
export default {
  async fetch(request, env) {
    return Response.json({
      ok: true,
      databaseBindingPresent: Boolean(env.DB),
      message: "Wrangler D1 minimal reproduction"
    });
  }
};
