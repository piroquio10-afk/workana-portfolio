export interface ContactPayload {
  name: string;
  email: string;
  inquiry: string;
  message: string;
  /** Honeypot — must stay empty. */
  company?: string;
}

export type ContactErrors = Partial<Record<keyof Omit<ContactPayload, "company">, string>>;

export const contactLimits = {
  name: 80,
  email: 120,
  inquiry: 120,
  message: 2000,
  messageMin: 20,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(data: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = (data.name ?? "").trim();
  const email = (data.email ?? "").trim();
  const inquiry = (data.inquiry ?? "").trim();
  const message = (data.message ?? "").trim();

  if (name.length < 2) errors.name = "Please tell me your name.";
  else if (name.length > contactLimits.name) errors.name = `Keep it under ${contactLimits.name} characters.`;

  if (!email) errors.email = "An email is needed so I can reply.";
  else if (!EMAIL_RE.test(email) || email.length > contactLimits.email) errors.email = "That email doesn't look right.";

  if (inquiry.length < 2) errors.inquiry = "What is this about? A project, a role, a question…";
  else if (inquiry.length > contactLimits.inquiry) errors.inquiry = `Keep it under ${contactLimits.inquiry} characters.`;

  if (message.length < contactLimits.messageMin)
    errors.message = `A little more detail, please (at least ${contactLimits.messageMin} characters).`;
  else if (message.length > contactLimits.message) errors.message = `Keep it under ${contactLimits.message} characters.`;

  return errors;
}
