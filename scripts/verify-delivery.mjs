import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const source = ts.transpileModule(
  fs.readFileSync("src/lib/submissions.ts", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  },
).outputText;
let calls = 0,
  fail = false,
  delayed = false;
const environment = {
  ENQUIRY_WEBHOOK_URL: "https://clinic-processor.example/enquiries",
  NEXT_PUBLIC_SITE_URL: "https://smilecraft.example",
};
const scope = {
  exports: {},
  require,
  process: { env: environment },
  URL,
  AbortSignal,
  console,
  fetch: async (_url, options) => {
    calls++;
    assert.ok(options.headers["Idempotency-Key"]);
    if (delayed) await new Promise((resolve) => setTimeout(resolve, 20));
    if (fail) throw Error("simulated delivery failure");
    return { ok: true };
  },
};
vm.runInNewContext(source, scope);
const submit = scope.exports.submit;
const schema = { safeParse: (body) => ({ success: true, data: body }) };
function request(id = "test-request") {
  return {
    headers: new Headers({
      origin: "https://smilecraft.example",
      "content-type": "application/json",
      host: "smilecraft.example",
    }),
    nextUrl: new URL("https://smilecraft.example/api/appointments"),
    text: async () =>
      JSON.stringify({ requestId: id, name: "Test only", consent: true }),
  };
}
const first = await submit(request(), schema, "appointment");
assert.equal(first.status, 201);
const payload = await first.json();
assert.ok(payload.reference.startsWith("SC-"));
assert.match(payload.message, /not a confirmed appointment/);
const replay = await submit(request(), schema, "appointment");
assert.equal(replay.status, 200);
assert.equal((await replay.json()).reference, payload.reference);
assert.equal(calls, 1);
fail = true;
const failure = await submit(request(), schema, "contact");
assert.equal(failure.status, 502);
assert.match((await failure.json()).error, /could not be confirmed/);
fail = false;
delayed = true;
const pending = submit(request("concurrent"), schema, "appointment");
await new Promise((resolve) => setTimeout(resolve, 0));
const duplicate = await submit(request("concurrent"), schema, "appointment");
assert.equal(duplicate.status, 409);
await pending;
console.log(
  "Delivery checks passed: acknowledged success, stable replay reference, downstream failure, concurrent duplicate rejection. All network delivery was mocked.",
);
