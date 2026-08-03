// Cloudflare Pages Function: receives the contact form and sends a branded
// enquiry email to info@dunnettgroup.com via Resend.
// Requires env var RESEND_API_KEY (set in Pages project settings).

const esc = (s) =>
  String(s || "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

function buildHtml(d) {
  const row = (label, value, extra) => `
    <tr>
      <td style="padding:10px 16px;border-bottom:1px solid #E5DFD3;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-weight:600;font-size:12px;color:#4A5568;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;vertical-align:top;">${label}</td>
      <td style="padding:10px 16px;border-bottom:1px solid #E5DFD3;font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:15px;color:#2C2A26;${extra || ""}">${value}</td>
    </tr>`;

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@400;600&display=swap');</style></head>
<body style="margin:0;padding:0;background:#F2EEE6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2EEE6;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(31,58,95,.12);">
        <tr>
          <td style="background:#1F3A5F;padding:28px 32px;border-bottom:4px solid #C2A14A;">
            <div style="font-family:'Montserrat',Arial,Helvetica,sans-serif;font-weight:600;color:#C2A14A;font-size:12px;letter-spacing:.25em;text-transform:uppercase;">New enquiry</div>
            <div style="font-family:'Montserrat',Arial,Helvetica,sans-serif;font-weight:700;color:#FFFFFF;font-size:24px;margin-top:6px;">DUNNETT GROUP</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px 8px;">
            <p style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:15px;color:#2C2A26;margin:0 0 18px;">
              A new enquiry has been submitted through the website contact form.
            </p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E5DFD3;border-radius:6px;">
              ${row("Name", esc(d.name))}
              ${row("Email", `<a href="mailto:${esc(d.email)}" style="color:#1F3A5F;">${esc(d.email)}</a>`)}
              ${row("Company", esc(d.company) || "&mdash;")}
              ${row("Enquiry type", esc(d.interest))}
              ${row("Message", esc(d.message).replace(/\n/g, "<br>") || "&mdash;", "line-height:1.55;")}
            </table>
            <p style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:13px;color:#4A5568;margin:20px 0 24px;">
              Reply directly to this email to respond to ${esc(d.name)}.
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:#F2EEE6;padding:16px 32px;border-top:1px solid #E5DFD3;">
            <span style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:12px;color:#4A5568;">
              Sent automatically from <a href="https://dunnettgroup.com" style="color:#1F3A5F;">dunnettgroup.com</a>
            </span>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}


function buildConfirmHtml(d) {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@400;600&display=swap');</style></head>
<body style="margin:0;padding:0;background:#F2EEE6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2EEE6;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(31,58,95,.12);">
        <tr>
          <td style="background:#1F3A5F;padding:28px 32px;border-bottom:4px solid #C2A14A;">
            <div style="font-family:'Montserrat',Arial,Helvetica,sans-serif;font-weight:600;color:#C2A14A;font-size:12px;letter-spacing:.25em;text-transform:uppercase;">Enquiry received</div>
            <div style="font-family:'Montserrat',Arial,Helvetica,sans-serif;font-weight:700;color:#FFFFFF;font-size:24px;margin-top:6px;">DUNNETT GROUP</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px;">
            <p style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:15px;color:#2C2A26;margin:0 0 14px;">Hello ${esc(d.name)},</p>
            <p style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:15px;color:#2C2A26;line-height:1.6;margin:0 0 14px;">
              Thank you for getting in touch. Your enquiry has been received and a member of the team will be in touch soon.
            </p>
            <p style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:15px;color:#2C2A26;line-height:1.6;margin:0 0 22px;">
              If you would prefer, you can book a discovery call at a time that suits you.
            </p>
            <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#C2A14A;border-radius:4px;">
              <a href="https://dunnettgroup.com/book" style="display:inline-block;padding:12px 22px;font-family:'Montserrat',Arial,Helvetica,sans-serif;font-size:14px;color:#1F3A5F;text-decoration:none;font-weight:700;">Book a discovery call</a>
            </td></tr></table>
          </td>
        </tr>
        <tr>
          <td style="background:#F2EEE6;padding:16px 32px;border-top:1px solid #E5DFD3;">
            <span style="font-family:'Open Sans',Arial,Helvetica,sans-serif;font-size:12px;color:#4A5568;">
              Dunnett Group &bull; Environmental, Health &amp; Safety &bull; <a href="https://dunnettgroup.com" style="color:#1F3A5F;">dunnettgroup.com</a>
            </span>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function slack(env, text) {
  if (!env.SLACK_WEBHOOK_URL) return;
  try {
    await fetch(env.SLACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  } catch (e) {}
}

export async function onRequestPost({ request, env }) {
  const json = (obj, status = 200) =>
    new Response(JSON.stringify(obj), {
      status,
      headers: { "Content-Type": "application/json" },
    });

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ success: false, message: "Invalid form data" }, 400);
  }

  // ---- Spam defences: every failure is silently "accepted" so bots learn nothing ----
  const silentOk = () => json({ success: true });

  // 1. Honeypot
  if (form.get("botcheck")) return silentOk();

  // 2. Origin must be the site itself (browser fetch always sends it)
  const origin = request.headers.get("Origin") || "";
  if (!/^https:\/\/(www\.)?dunnettgroup\.com$/.test(origin)) return silentOk();

  // 3. Time trap: real visitors take more than 4s to fill the form.
  //    The field is added by script.js on submit; direct POSTs never have it.
  const elapsed = parseInt(form.get("elapsed"), 10);
  if (!Number.isFinite(elapsed) || elapsed < 4000) return silentOk();

  // 4. Known spam-campaign content: links, or non-English "what is your price" asks
  const rawMsg = (form.get("message") || "").toString();
  const spamWords = /(ver\u00f0|harga|\u1ecdn\u1ee5ah\u1ecba|\u00e1r\u00e1t|precio|pre\u00e7o|prezzo|\u0446\u0435\u043d\u0430|\u0446\u0456\u043d\u0430|\u0633\u0639\u0631|\u4ef7\u683c|\u50f9\u683c|gi\u00e1 c\u1ea3|fiyat|hinta|\u03c4\u03b9\u03bc\u03ae|\u05de\u05d7\u05d9\u05e8|\u0915\u0940\u092e\u0924|\u09a6\u09be\u09ae|\u0e23\u0e32\u0e04\u0e32|\uac00\uaca9|\u4fa1\u683c)/i;
  if (/https?:\/\//i.test(rawMsg) || spamWords.test(rawMsg)) return silentOk();

  const d = {
    name: (form.get("name") || "").toString().trim().slice(0, 200),
    email: (form.get("email") || "").toString().trim().slice(0, 200),
    company: (form.get("company") || "").toString().trim().slice(0, 200),
    interest: (form.get("interest") || "").toString().trim().slice(0, 200),
    message: (form.get("message") || "").toString().trim().slice(0, 5000),
  };

  if (!d.name || !d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return json({ success: false, message: "Please provide a valid name and email." }, 400);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Dunnett Group Website <enquiries@dunnettgroup.com>",
      to: [env.ENQUIRY_TO || "info@dunnettgroup.com"],
      ...(env.ENQUIRY_BCC ? { bcc: [env.ENQUIRY_BCC] } : {}),
      reply_to: d.email,
      subject: `New enquiry from ${d.name}${d.company ? " (" + d.company + ")" : ""}`,
      html: buildHtml(d),
      text: `New enquiry via dunnettgroup.com\n\nName: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company || "-"}\nEnquiry type: ${d.interest}\n\nMessage:\n${d.message || "-"}`,
    }),
  });

  if (!res.ok) {
    await slack(env, `:rotating_light: *Enquiry email FAILED to send* (Resend ${res.status}) — from ${d.name} <${d.email}>. Check the Resend dashboard.`);
    return json({ success: false, message: "Email service error" }, 502);
  }

  await slack(env, `:email: *New enquiry on dunnettgroup.com*\n*${d.name}*${d.company ? " — " + d.company : ""} <${d.email}>\n_${d.interest}_\n>${d.message.slice(0, 300).replace(/\n/g, " ")}`);

  // Confirmation to the enquirer; failure here never fails the enquiry itself
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Dunnett Group <enquiries@dunnettgroup.com>",
        to: [d.email],
        reply_to: env.ENQUIRY_TO || "info@dunnettgroup.com",
        subject: "We've received your enquiry - Dunnett Group",
        html: buildConfirmHtml(d),
        text: `Hello ${d.name},\n\nThank you for getting in touch. Your enquiry has been received and a member of the team will be in touch soon.\n\nIf you would prefer, you can book a discovery call: https://dunnettgroup.com/book\n\nDunnett Group\ndunnettgroup.com`,
      }),
    });
  } catch (e) {}

  return json({ success: true });
}
