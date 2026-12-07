import type { NextApiRequest, NextApiResponse } from 'next';
import type { ContactApiResponse, ContactFormValues, ProjectNeed } from '@/types';

const ALLOWED_NEEDS: ProjectNeed[] = [
  'website',
  'redesign',
  'web-app',
  'ecommerce',
  'advice',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: Partial<ContactFormValues>): {
  valid: boolean;
  fieldErrors: Partial<Record<keyof ContactFormValues, string>>;
  sanitized?: ContactFormValues;
} {
  const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const business = typeof body.business === 'string' ? body.business.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const needs = Array.isArray(body.needs)
    ? body.needs.filter((n): n is ProjectNeed => ALLOWED_NEEDS.includes(n))
    : [];

  if (name.length < 2) {
    fieldErrors.name = 'Please add your name.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please add a valid email address.';
  }
  if (message.length < 5) {
    fieldErrors.message = 'Please add a short brief about your project.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    fieldErrors: {},
    sanitized: { name, business, email, phone, message, needs },
  };
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ContactApiResponse>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      configured: true,
      message: 'Method not allowed. Use POST to submit an enquiry brief.',
    });
  }

  const validation = validatePayload(req.body || {});
  if (!validation.valid || !validation.sanitized) {
    return res.status(400).json({
      ok: false,
      configured: true,
      message: 'Add your name, email, and a short brief to send.',
      fieldErrors: validation.fieldErrors,
    });
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return res.status(503).json({
      ok: false,
      configured: false,
      message:
        'Your brief passed validation, but email delivery is not configured yet (ENQUIRY_WEBHOOK_URL is unset). Please reach us via WhatsApp or email while setup is completed.',
    });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.ENQUIRY_WEBHOOK_SECRET
          ? { 'x-webhook-secret': process.env.ENQUIRY_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({
        source: 'vrinda-tech-web-app',
        submittedAt: new Date().toISOString(),
        enquiry: validation.sanitized,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        configured: true,
        message: "Couldn't send — please try WhatsApp or email directly.",
      });
    }

    return res.status(200).json({
      ok: true,
      configured: true,
      message: "Sent ✓ — we'll reply soon",
    });
  } catch {
    return res.status(502).json({
      ok: false,
      configured: true,
      message: "Couldn't send — please try WhatsApp or email directly.",
    });
  }
}
