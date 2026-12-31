import assert from "node:assert/strict";
import contact from "../functions/contact.ts";

delete process.env.RESEND_API_KEY;
delete process.env.CONTACT_FROM_EMAIL;
const form = { name: "Test", category: "Complaint", email: "user@example.org", message: "Test" };
const post = data => contact.fetch(new Request("https://example.org/api/contact", {
  method: "POST", body: JSON.stringify(data)
}));
let sent;
globalThis.fetch = async (url, init) => {
  assert.equal(url, "https://api.resend.com/emails");
  sent = JSON.parse(init.body);
  return Response.json({});
};
assert.equal((await post(null)).status, 400);
assert.equal((await post({ ...form, email: "invalid" })).status, 400);
assert.equal((await post({ company: "bot" })).status, 200);
assert.equal((await post(form)).status, 503);
assert.equal(sent, undefined);
process.env.RESEND_API_KEY = "mock";
process.env.CONTACT_FROM_EMAIL = "sender@example.org";
assert.equal((await post(form)).status, 200);
assert.equal(sent.reply_to, form.email);
assert.ok(sent.text.includes(form.message));
console.log("Contact checks passed");
