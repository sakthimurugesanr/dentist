import assert from "node:assert/strict";
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3000";
const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
assert.ok(paths.length >= 34, "Sitemap must cover primary and detail pages");
const links = new Set();
const homeHtml = await (await fetch(origin)).text();
const imageUrls = [
  ...new Set(
    [...homeHtml.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) =>
      m[1].replaceAll("&amp;", "&"),
    ),
  ),
];
for (const image of imageUrls) {
  const response = await fetch(new URL(image, origin));
  assert.equal(response.status, 200, `Image failed: ${image}`);
  assert.match(response.headers.get("content-type") || "", /^image\//);
}
for (let i = 0; i < paths.length; i += 4) {
  await Promise.all(
    paths.slice(i, i + 4).map(async (path) => {
      const response = await fetch(origin + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.ok(html.includes("<h1"), `${path} needs a heading`);
      assert.ok(html.includes("canonical"), `${path} needs a canonical`);
      for (const m of html.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/gi)) {
        if (!m[1].startsWith("/_next")) links.add(m[1]);
      }
    }),
  );
}
for (const path of links) {
  assert.ok(
    paths.includes(path) ||
      path === "/opengraph-image" ||
      path === "/favicon.ico",
    `Uncovered internal link ${path}`,
  );
}
assert.equal((await fetch(origin + "/missing-page")).status, 404);
assert.equal(
  (await fetch(origin + "/treatments/missing-treatment")).status,
  404,
);
assert.equal((await fetch(origin + "/opengraph-image")).status, 200);
const availability = await (await fetch(origin + "/api/availability")).json();
assert.equal(availability.mode, "enquiry");
assert.deepEqual(availability.availableSlots, []);
const date = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
const base = {
  name: "Local Test",
  phone: "9876543210",
  email: "test@example.com",
  consent: true,
  requestId: crypto.randomUUID(),
  website: "",
};
const appointment = {
  ...base,
  branch: "primary-clinic",
  treatment: "teeth-cleaning",
  dentist: "no-preference",
  date,
  time: "9:30 AM–2:00 PM",
};
async function post(path, data, status, headers = {}) {
  const response = await fetch(origin + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(data),
  });
  assert.equal(response.status, status, `${path}: ${await response.text()}`);
}
await post("/api/appointments", appointment, 503, { Origin: origin });
await post(
  "/api/contact",
  {
    ...base,
    subject: "Local verification",
    message: "This is a local verification request.",
  },
  503,
  { Origin: origin },
);
await post("/api/appointments", { ...appointment, consent: false }, 400);
await post("/api/appointments", { ...appointment, date: "2000-01-01" }, 400);
await post("/api/appointments", { ...appointment, date: "2027-02-31" }, 400);
await post("/api/appointments", { ...appointment, time: "reserved-slot" }, 400);
await post(
  "/api/contact",
  {
    ...base,
    website: "bot",
    subject: "Local verification",
    message: "This is a test request.",
  },
  400,
);
await post("/api/appointments", appointment, 403, {
  Origin: "https://untrusted.example",
});
assert.equal(
  (
    await fetch(origin + "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "test",
    })
  ).status,
  415,
);
assert.equal(
  (
    await fetch(origin + "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "invalid-json",
    })
  ).status,
  400,
);
let limited = false;
for (let i = 0; i < 5; i++) {
  const r = await fetch(origin + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  if (r.status === 429) {
    limited = true;
    assert.equal(r.headers.get("retry-after"), "600");
    break;
  }
}
assert.ok(limited, "Rate limiting must engage");
console.log(
  JSON.stringify(
    {
      routesPassed: paths.length,
      internalLinksCovered: links.size,
      notFound: true,
      openGraph: true,
      availability: "enquiry-only",
      apiValidation: true,
      disconnectedDelivery: 503,
      originProtection: true,
      rateLimit: 429,
    },
    null,
    2,
  ),
);
