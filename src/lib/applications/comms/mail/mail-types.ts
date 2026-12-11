// Browser-facing mail data only. Server records and intelligence stay on the server.
export type MailThread = {
  _id: string;
  subject: string;
  department: string;
  createdAt?: string;
  updatedAt?: string;
};

export type MailMessage = {
  _id: string;
  sender: 'investigator' | 'department';
  body: string;
  createdAt: string;
};

export type Mailbox = { thread: MailThread; messages: MailMessage[] };
export type ViewerPhase = 'opening' | 'open' | 'closing';
export type HeadingOrigin = {
  heading: HTMLDivElement;
  home: HTMLDivElement;
  trigger: HTMLButtonElement;
};

export function formatMailDate(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  }).format(new Date(value));
}
