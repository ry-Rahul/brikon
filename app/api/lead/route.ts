// Receives a lead from the site's forms and saves it to the Google Sheet
// through the Google Apps Script web app in GOOGLE_SHEET_WEBHOOK_URL.

// Only these fields are saved in the sheet
const FIELDS = ["name", "email", "phone", "pin", "localPainter", "start"] as const;

export async function POST(request: Request) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false, error: "Sheet URL is not set" }, { status: 500 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Only the known fields, as short plain text
  const lead: Record<string, string> = {};
  for (const k of FIELDS) lead[k] = String(data[k] ?? "").trim().slice(0, 300);
  if (!lead.name || !/^[6-9]\d{9}$/.test(lead.phone)) {
    return Response.json({ ok: false, error: "Name and a valid phone number are required" }, { status: 400 });
  }

  try {
    // Sent as JSON; the script reads it from e.postData.contents
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Sheet responded ${res.status}`);
    // The script answers with JSON such as {"success":true} or {"success":false,"message":"..."}
    const text = await res.text();
    let reply: { success?: boolean; ok?: boolean; message?: string } = {};
    try {
      reply = JSON.parse(text);
    } catch {
      throw new Error(`Sheet sent an unexpected reply: ${text.slice(0, 120)}`);
    }
    if (reply.success === false || reply.ok === false) throw new Error(reply.message || "Sheet refused the lead");
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Lead could not be saved to the sheet:", e);
    return Response.json({ ok: false, error: "Could not save" }, { status: 502 });
  }
}
