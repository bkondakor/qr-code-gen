import { useState } from 'react';
import { HiGlobeAlt } from 'react-icons/hi2';
import { Input } from '../ui';

interface URLFormProps {
  value: string;
  onChange: (value: string) => void;
}

function isValidUrl(str: string): boolean {
  if (!str) return true;
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function URLForm({ value, onChange }: URLFormProps) {
  const [touched, setTouched] = useState(false);
  const valid = isValidUrl(value);

  return (
    <div className="space-y-4">
      <Input
        label="URL"
        type="url"
        placeholder="https://example.com"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        error={touched && !valid ? 'Please enter a valid URL (https://...)' : undefined}
        icon={<HiGlobeAlt className="h-5 w-5" />}
      />
    </div>
  );
}
