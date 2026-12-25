// Run: npm run test:contact
import assert from "node:assert/strict";
import { classifyContact, escapeHtml } from "../lib/contact-spam.ts";

const base = { name: "Priya Shah", email: "priya@acme.com.au", message: "Hi Eitan, keen to talk." };
const cases = [
  // Genuine messages must never be held back.
  ["plain enquiry", {}, "ok"],
  ["short hello", { message: "Hi!" }, "ok"],
  ["Hebrew", { message: "שלום איתן, אשמח לדבר" }, "ok"],
  ["Chinese", { message: "你好，想和你合作" }, "ok"],
  ["dotted work address", { email: "a.b.c.d@university.edu" }, "ok"],
  ["ordinary Gmail", { email: "john.p.smith@gmail.com" }, "ok"],
  ["talks about SEO and backlinks", { message: "Our backlinks dropped after a migration. Can you advise?" }, "ok"],
  ["asks about contact forms", { message: "Our contact form is broken, can you help?" }, "ok"],
  ["two links", { message: "See https://a.com and https://b.com" }, "ok"],
  ["only a phone number", { message: "0412 555 019" }, "suspect"],
  ["dotted Gmail, real words", { email: "a.b.c.d@gmail.com" }, "suspect"],
  ["no Origin header, real words", { offSite: true }, "suspect"],
  ["lookalike domain is not matched", { email: "x@notexample.com" }, "ok"],
  // Patterns from the real spam (addresses and numbers here are made up).
  ["number + dotted Gmail", { email: "q.w.e.r.t.y@gmail.com", message: "8135550142" }, "spam"],
  ["number + direct post", { message: "8135550142", offSite: true }, "spam"],
  ["known sender", { email: "a@jmailservice.com" }, "spam"],
  ["known sender, subdomain", { email: "a@mail.jmailservice.com" }, "spam"],
  ["reserved domain", { email: "a@example.com" }, "spam"],
  ["hidden field filled", { honeypot: "Acme" }, "spam"],
];

for (const [label, input, want] of cases) {
  const got = classifyContact({ ...base, ...input });
  assert.equal(got.verdict, want, `${label}: ${JSON.stringify(got)}`);
}
assert.equal(escapeHtml(`<a href="x">'&`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
console.log(`contact spam: ${cases.length + 1} checks passed`);
