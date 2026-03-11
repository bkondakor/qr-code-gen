import { HiEnvelope } from 'react-icons/hi2';
import { Input, TextArea } from '../ui';

export interface EmailData {
  to: string;
  subject: string;
  body: string;
}

interface EmailFormProps {
  value: EmailData;
  onChange: (value: EmailData) => void;
}

export function EmailForm({ value, onChange }: EmailFormProps) {
  const update = (field: keyof EmailData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [field]: e.target.value });

  return (
    <div className="space-y-4">
      <Input
        label="To"
        type="email"
        placeholder="recipient@example.com"
        value={value.to}
        onChange={update('to')}
        icon={<HiEnvelope className="h-5 w-5" />}
      />
      <Input
        label="Subject"
        placeholder="Email subject"
        value={value.subject}
        onChange={update('subject')}
      />
      <TextArea
        label="Body"
        placeholder="Email body..."
        value={value.body}
        onChange={update('body')}
        rows={5}
      />
    </div>
  );
}
