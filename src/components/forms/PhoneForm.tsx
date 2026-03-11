import { HiPhone } from 'react-icons/hi2';
import { Input } from '../ui';

interface PhoneFormProps {
  value: string;
  onChange: (value: string) => void;
}

export function PhoneForm({ value, onChange }: PhoneFormProps) {
  return (
    <div className="space-y-4">
      <Input
        label="Phone Number"
        type="tel"
        placeholder="+1 (555) 123-4567"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        icon={<HiPhone className="h-5 w-5" />}
      />
    </div>
  );
}
