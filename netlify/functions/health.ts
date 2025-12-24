export default async () => {
  return {
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ok: true, name: "malay-portfolio", ts: new Date().toISOString() }),
  };
};
