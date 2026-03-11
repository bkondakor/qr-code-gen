export type QRType = 'url' | 'vcard' | 'wifi' | 'email' | 'phone' | 'sms' | 'text' | 'event';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QROptions {
  size?: number;
  errorCorrection?: ErrorCorrectionLevel;
  darkColor?: string;
  lightColor?: string;
}

export interface VCardData {
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  org?: string;
  title?: string;
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  website?: string;
  notes?: string;
}

export interface WiFiData {
  ssid: string;
  password?: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden?: boolean;
}

export interface EmailData {
  to: string;
  subject?: string;
  body?: string;
}

export interface SMSData {
  phone: string;
  message?: string;
}

export interface EventData {
  summary: string;
  startDate: string;
  endDate: string;
  location?: string;
  description?: string;
}

export interface TextStyle {
  fontSize: number;
  fontFamily: string;
  bold: boolean;
  italic: boolean;
  color: string;
  align: 'left' | 'center' | 'right';
}

export interface QRConfig {
  type: QRType;
  data: unknown;
  options: QROptions;
  title: string;
  label: string;
  titleStyle: TextStyle;
  labelStyle: TextStyle;
}
