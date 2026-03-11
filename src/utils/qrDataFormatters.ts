import type { VCardData, WiFiData, EmailData, SMSData, EventData } from '../types';

export function formatURL(url: string): string {
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  return url;
}

export function formatVCard(contact: VCardData): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${contact.lastName};${contact.firstName};;;`,
    `FN:${contact.firstName} ${contact.lastName}`,
  ];

  if (contact.org) lines.push(`ORG:${contact.org}`);
  if (contact.title) lines.push(`TITLE:${contact.title}`);
  if (contact.phone) lines.push(`TEL:${contact.phone}`);
  if (contact.email) lines.push(`EMAIL:${contact.email}`);
  if (contact.street || contact.city || contact.state || contact.zip || contact.country) {
    lines.push(
      `ADR:;;${contact.street ?? ''};${contact.city ?? ''};${contact.state ?? ''};${contact.zip ?? ''};${contact.country ?? ''}`
    );
  }
  if (contact.website) lines.push(`URL:${contact.website}`);
  if (contact.notes) lines.push(`NOTE:${contact.notes}`);

  lines.push('END:VCARD');
  return lines.join('\n');
}

export function formatWiFi(wifi: WiFiData): string {
  const parts = [
    `WIFI:T:${wifi.encryption}`,
    `S:${wifi.ssid}`,
  ];
  if (wifi.password) parts.push(`P:${wifi.password}`);
  if (wifi.hidden) parts.push('H:true');
  return parts.join(';') + ';;';
}

export function formatEmail(email: EmailData): string {
  const params: string[] = [];
  if (email.subject) params.push(`subject=${encodeURIComponent(email.subject)}`);
  if (email.body) params.push(`body=${encodeURIComponent(email.body)}`);
  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${email.to}${query}`;
}

export function formatPhone(phone: string): string {
  return `tel:${phone}`;
}

export function formatSMS(sms: SMSData): string {
  if (sms.message) {
    return `smsto:${sms.phone}:${sms.message}`;
  }
  return `smsto:${sms.phone}`;
}

export function formatText(text: string): string {
  return text;
}

export function formatEvent(event: EventData): string {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${formatDate(event.startDate)}`,
    `DTEND:${formatDate(event.endDate)}`,
    `SUMMARY:${event.summary}`,
  ];

  if (event.location) lines.push(`LOCATION:${event.location}`);
  if (event.description) lines.push(`DESCRIPTION:${event.description}`);

  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\n');
}
