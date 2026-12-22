import emailjs from '@emailjs/browser';

export interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
  subject?: string;
}

export interface ContactSubmissionResult {
  status: 'sent' | 'unconfigured' | 'error';
  message: string;
}

function getEmailJsConfig() {
  const serviceId = (
    import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
  )?.trim();
  const templateId = (
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
  )?.trim();
  const publicKey = (
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined
  )?.trim();

  return { serviceId, templateId, publicKey };
}

function isConfiguredValue(value: string | undefined): value is string {
  return Boolean(value && !value.startsWith('your_emailjs_'));
}

/**
 * Sends a contact form payload via @emailjs/browser when all EmailJS
 * Vite environment variables are configured. Reports `unconfigured` when
 * credentials are absent so the UI can fall back to mailto honestly.
 */
export async function submitContactMessage(
  payload: ContactFormPayload,
): Promise<ContactSubmissionResult> {
  const { serviceId, templateId, publicKey } = getEmailJsConfig();

  if (
    !isConfiguredValue(serviceId) ||
    !isConfiguredValue(templateId) ||
    !isConfiguredValue(publicKey)
  ) {
    return {
      status: 'unconfigured',
      message:
        'Email delivery is not configured in this environment yet. Please email Deepak directly or use the pre-filled email link below.',
    };
  }

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: payload.name,
        from_email: payload.email,
        message: payload.message,
      },
      { publicKey },
    );

    if (response.status < 200 || response.status >= 300) {
      return {
        status: 'error',
        message:
          'Unable to send your message right now. Please try again or email Deepak directly.',
      };
    }

    return {
      status: 'sent',
      message: `Thank you, ${payload.name}. Your message has been sent successfully.`,
    };
  } catch {
    return {
      status: 'error',
      message:
        'Failed to send your message via EmailJS. Please try again or use direct email.',
    };
  }
}
