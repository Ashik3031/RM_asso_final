import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const consultationSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid business or personal email address."),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((val) => val.length === 0 || val.length >= 7, {
      message: "Please enter a valid phone or WhatsApp number with country code.",
    })
    .optional(),
  serviceInterest: z.string().trim().min(2, "Please select a service."),
  jurisdiction: z.string().trim().optional(),
  visasRequired: z.string().trim().optional(),
  timeline: z.string().trim().optional(),
  message: z.string().trim().max(2000).optional(),
  // Honeypot field must remain empty
  companyWebsite: z.string().max(0, "Spam check failed.").optional(),
  formStartedAt: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Basic bot timing guard (less than 1.2s between render and submit)
    if (data.formStartedAt && Date.now() - data.formStartedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected. Please try again." },
        { status: 400 }
      );
    }

    const payload = {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || "Not provided",
      serviceInterest: data.serviceInterest,
      jurisdiction: data.jurisdiction || "Undecided",
      visasRequired: data.visasRequired || "Not specified",
      timeline: data.timeline || "Not specified",
      message: data.message || "",
      submittedAt: new Date().toISOString(),
      source: "richmanassociate.ae-nextjs",
    };

    const webhookUrl = process.env.CONSULTATION_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not reach our scheduling service right now. Please contact us directly on WhatsApp (+971 52 193 4887) or email info@richmanassociate.ae.",
          },
          { status: 502 }
        );
      }
    } else {
      // Structured server log for verified intake when CRM webhook env is not yet attached
      console.info("[RichMan Associate Consultation Lead]", JSON.stringify(payload));
    }

    return NextResponse.json({
      ok: true,
      configuredWebhook: Boolean(webhookUrl),
      message:
        "Thank you. Your consultation request has been received by our Dubai advisory team. A dedicated specialist will respond within one business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
