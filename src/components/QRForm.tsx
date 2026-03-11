import { useQRContext } from '../context/QRContext';
import type { QRType } from '../types';
import { HiGlobeAlt, HiIdentification, HiWifi, HiEnvelope, HiPhone, HiChatBubbleLeft, HiDocumentText, HiCalendarDays } from 'react-icons/hi2';
import { URLForm } from './forms/URLForm';
import { VCardForm } from './forms/VCardForm';
import { WiFiForm } from './forms/WiFiForm';
import { EmailForm } from './forms/EmailForm';
import { PhoneForm } from './forms/PhoneForm';
import { SMSForm } from './forms/SMSForm';
import { TextForm } from './forms/TextForm';
import { EventForm } from './forms/EventForm';
import TitleLabelEditor from './TitleLabelEditor';
import QROptionsPanel from './QROptions';

const QR_TYPES: { value: QRType; label: string; icon: React.ReactNode }[] = [
  { value: 'url', label: 'URL', icon: <HiGlobeAlt className="w-4 h-4" /> },
  { value: 'vcard', label: 'vCard', icon: <HiIdentification className="w-4 h-4" /> },
  { value: 'wifi', label: 'WiFi', icon: <HiWifi className="w-4 h-4" /> },
  { value: 'email', label: 'Email', icon: <HiEnvelope className="w-4 h-4" /> },
  { value: 'phone', label: 'Phone', icon: <HiPhone className="w-4 h-4" /> },
  { value: 'sms', label: 'SMS', icon: <HiChatBubbleLeft className="w-4 h-4" /> },
  { value: 'text', label: 'Text', icon: <HiDocumentText className="w-4 h-4" /> },
  { value: 'event', label: 'Event', icon: <HiCalendarDays className="w-4 h-4" /> },
];

const DEFAULT_DATA: Record<QRType, unknown> = {
  url: '',
  vcard: { firstName: '', lastName: '', phone: '', email: '', org: '', title: '', street: '', city: '', state: '', zip: '', country: '', website: '', notes: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA' as const, hidden: false },
  email: { to: '', subject: '', body: '' },
  phone: '',
  sms: { phone: '', message: '' },
  text: '',
  event: { summary: '', location: '', startDate: '', endDate: '', description: '' },
};

export default function QRForm() {
  const { config, setType, setData, setOptions, setTitle, setLabel, setTitleStyle, setLabelStyle } = useQRContext();

  const handleTypeChange = (type: QRType) => {
    setType(type);
    setData(DEFAULT_DATA[type]);
  };

  const renderForm = () => {
    switch (config.type) {
      case 'url':
        return <URLForm value={(config.data as string) || ''} onChange={setData} />;
      case 'vcard':
        return <VCardForm value={config.data as Parameters<typeof VCardForm>[0]['value']} onChange={setData} />;
      case 'wifi':
        return <WiFiForm value={config.data as Parameters<typeof WiFiForm>[0]['value']} onChange={setData} />;
      case 'email':
        return <EmailForm value={config.data as Parameters<typeof EmailForm>[0]['value']} onChange={setData} />;
      case 'phone':
        return <PhoneForm value={(config.data as string) || ''} onChange={setData} />;
      case 'sms':
        return <SMSForm value={config.data as Parameters<typeof SMSForm>[0]['value']} onChange={setData} />;
      case 'text':
        return <TextForm value={(config.data as string) || ''} onChange={setData} />;
      case 'event':
        return <EventForm value={config.data as Parameters<typeof EventForm>[0]['value']} onChange={setData} />;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-sm font-semibold text-gray-700 mb-3">QR Code Type</h2>
        <div className="grid grid-cols-4 gap-2">
          {QR_TYPES.map(({ value, label, icon }) => (
            <button
              key={value}
              onClick={() => handleTypeChange(value)}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                config.type === value
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Content</h2>
        {renderForm()}
      </div>

      <hr className="border-gray-200" />

      <details className="group">
        <summary className="text-sm font-semibold text-gray-700 cursor-pointer select-none flex items-center gap-1">
          <span className="transition-transform group-open:rotate-90">&#9654;</span>
          Title & Label
        </summary>
        <div className="mt-3">
          <TitleLabelEditor
            title={config.title}
            label={config.label}
            titleStyle={config.titleStyle}
            labelStyle={config.labelStyle}
            onTitleChange={setTitle}
            onLabelChange={setLabel}
            onTitleStyleChange={setTitleStyle}
            onLabelStyleChange={setLabelStyle}
          />
        </div>
      </details>

      <details className="group">
        <summary className="text-sm font-semibold text-gray-700 cursor-pointer select-none flex items-center gap-1">
          <span className="transition-transform group-open:rotate-90">&#9654;</span>
          QR Code Options
        </summary>
        <div className="mt-3">
          <QROptionsPanel
            options={{
              size: config.options.size ?? 300,
              errorCorrection: config.options.errorCorrection ?? 'M',
              darkColor: config.options.darkColor ?? '#000000',
              lightColor: config.options.lightColor ?? '#ffffff',
            }}
            onChange={setOptions}
          />
        </div>
      </details>
    </div>
  );
}
