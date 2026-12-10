export async function sendMail(to, subject, html) {
  if (!process.env.RESEND_API_KEY) { console.log("[MAIL non envoyé]", to, subject, html); return; }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.MAIL_FROM || "onboarding@resend.dev", to, subject, html }),
  });
  if (!res.ok) console.error("Erreur Resend", await res.text());
}
