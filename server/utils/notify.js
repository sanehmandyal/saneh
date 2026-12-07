function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendResendEmail({ name, email, projectType, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.NOTIFY_EMAIL;
  if (!apiKey || !toEmail) return;

  const fromEmail = process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `New Portfolio Inquiry: ${projectType} from ${name}`,
      text: [
        `New contact form message from your portfolio`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #141413;">
          <h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
          <hr style="border: 0; border-top: 1px solid #e4e2dc; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    }),
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    throw new Error(`Resend HTTP ${res.status}`);
  }
}

async function sendTelegramAlert({ name, email, projectType, message }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return;

  const text = [
    `New Portfolio Inquiry`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${projectType}`,
    ``,
    message,
  ].join("\n");

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: text.slice(0, 4000),
    }),
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    throw new Error(`Telegram HTTP ${res.status}`);
  }
}

async function sendNtfyPush({ name, email, projectType, message }) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return;

  const baseUrl = (process.env.NTFY_URL || "https://ntfy.sh").replace(/\/$/, "");
  const body = `From: ${name} (${email})\nService: ${projectType}\n\n${message}`;

  const res = await fetch(`${baseUrl}/${encodeURIComponent(topic)}`, {
    method: "POST",
    headers: {
      Title: `Portfolio: ${projectType} - ${name}`.slice(0, 120),
      Priority: "high",
    },
    body: body.slice(0, 3500),
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    throw new Error(`ntfy HTTP ${res.status}`);
  }
}

export async function sendInquiryNotifications(payload) {
  const tasks = [
    sendResendEmail(payload),
    sendTelegramAlert(payload),
    sendNtfyPush(payload),
  ];

  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === "rejected") {
      console.error("[notify] notification failed:", r.reason?.message || r.reason);
    }
  }
}
