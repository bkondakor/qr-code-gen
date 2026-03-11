import { HiPhone } from 'react-icons/hi2';
import { Input, TextArea } from '../ui';

export interface SMSData {
  phone: string;
  message: string;
}

interface SMSFormProps {
  value: SMSData;
  onChange: (value: SMSData) => void;
}

export function SMSForm({ value, onChange }: SMSFormProps) {
  return (
    <div className="space-y-4">
      <Input
        label="Phone Number"
        type="tel"
        placeholder="+1 (555) 123-4567"
        value={value.phone}
        onChange={(e) => onChange({ ...value, phone: e.target.value })}
        icon={<HiPhone className="h-5 w-5" />}
      />
      <TextArea
        label="Message"
        placeholder="Your message..."
        value={value.message}
        onChange={(e) => onChange({ ...value, message: e.target.value })}
        rows={4}
      />
    </div>
  );
}
