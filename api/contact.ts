interface ContactPayload {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return res.status(500).json({ error: 'EmailJS environment variables are not configured' });
  }

  const body: ContactPayload =
    typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

  const name = body.name?.trim();
  const email = body.email?.trim();
  const projectType = body.projectType?.trim() || 'General';
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and project details are required' });
  }

  try {
    const emailjsRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: {
          from_name: name,
          from_email: email,
          project_type: projectType,
          message,
        },
      }),
    });

    if (!emailjsRes.ok) {
      const errText = await emailjsRes.text();
      return res.status(502).json({ error: errText || 'EmailJS delivery failed' });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: 'Failed to reach EmailJS' });
  }
}
