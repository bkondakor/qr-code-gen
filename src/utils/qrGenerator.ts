import * as QRCode from 'qrcode';
import type { QROptions } from '../types';

export async function generateQRDataURL(data: string, options?: QROptions): Promise<string> {
  if (!data) return '';

  return QRCode.toDataURL(data, {
    width: options?.size ?? 300,
    errorCorrectionLevel: options?.errorCorrection ?? 'M',
    color: {
      dark: options?.darkColor ?? '#000000',
      light: options?.lightColor ?? '#ffffff',
    },
    margin: 2,
  });
}

export async function generateQRSVG(data: string, options?: QROptions): Promise<string> {
  if (!data) return '';

  return QRCode.toString(data, {
    type: 'svg',
    width: options?.size ?? 300,
    errorCorrectionLevel: options?.errorCorrection ?? 'M',
    color: {
      dark: options?.darkColor ?? '#000000',
      light: options?.lightColor ?? '#ffffff',
    },
    margin: 2,
  });
}
