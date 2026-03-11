import { useState, useEffect, useRef, useMemo } from 'react';
import { generateQRDataURL, generateQRSVG } from '../utils/qrGenerator';
import {
  formatURL, formatVCard, formatWiFi, formatEmail,
  formatPhone, formatSMS, formatText, formatEvent,
} from '../utils/qrDataFormatters';
import type { QRConfig } from '../types';

function formatData(config: QRConfig): string {
  const { type, data } = config;
  if (!data) return '';

  switch (type) {
    case 'url': return formatURL(data as string);
    case 'vcard': return formatVCard(data as Parameters<typeof formatVCard>[0]);
    case 'wifi': return formatWiFi(data as Parameters<typeof formatWiFi>[0]);
    case 'email': return formatEmail(data as Parameters<typeof formatEmail>[0]);
    case 'phone': return formatPhone(data as string);
    case 'sms': return formatSMS(data as Parameters<typeof formatSMS>[0]);
    case 'text': return formatText(data as string);
    case 'event': return formatEvent(data as Parameters<typeof formatEvent>[0]);
    default: return typeof data === 'string' ? data : '';
  }
}

function hasContent(config: QRConfig): boolean {
  const { type, data } = config;
  if (!data) return false;
  if (typeof data === 'string') return data.trim().length > 0;
  if (type === 'vcard') {
    const d = data as { firstName?: string; lastName?: string };
    return !!(d.firstName || d.lastName);
  }
  if (type === 'wifi') return !!(data as { ssid?: string }).ssid;
  if (type === 'email') return !!(data as { to?: string }).to;
  if (type === 'sms') return !!(data as { phone?: string }).phone;
  if (type === 'event') return !!(data as { summary?: string }).summary;
  return false;
}

export function useQRCode(config: QRConfig) {
  const [qrDataURL, setQrDataURL] = useState<string>('');
  const [qrSVG, setQrSVG] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dataStr = useMemo(() => {
    try {
      return hasContent(config) ? formatData(config) : '';
    } catch {
      return '';
    }
  }, [config.type, config.data]);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!dataStr) {
      setQrDataURL('');
      setQrSVG('');
      setError(null);
      return;
    }

    timeoutRef.current = setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [dataURL, svg] = await Promise.all([
          generateQRDataURL(dataStr, config.options),
          generateQRSVG(dataStr, config.options),
        ]);
        setQrDataURL(dataURL);
        setQrSVG(svg);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to generate QR code');
        setQrDataURL('');
        setQrSVG('');
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [dataStr, config.options]);

  return { qrDataURL, qrSVG, isLoading, error };
}
