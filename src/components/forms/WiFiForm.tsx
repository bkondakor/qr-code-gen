import { useState } from 'react';
import { HiWifi, HiEye, HiEyeSlash, HiLockClosed } from 'react-icons/hi2';
import { Input, Select, Checkbox } from '../ui';

export interface WiFiData {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

interface WiFiFormProps {
  value: WiFiData;
  onChange: (value: WiFiData) => void;
}

const encryptionOptions = [
  { value: 'WPA', label: 'WPA/WPA2' },
  { value: 'WEP', label: 'WEP' },
  { value: 'nopass', label: 'None' },
];

export function WiFiForm({ value, onChange }: WiFiFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4">
      <Input
        label="Network Name (SSID)"
        value={value.ssid}
        onChange={(e) => onChange({ ...value, ssid: e.target.value })}
        placeholder="My WiFi Network"
        icon={<HiWifi className="h-5 w-5" />}
      />

      <Select
        label="Encryption"
        options={encryptionOptions}
        value={value.encryption}
        onChange={(e) => onChange({ ...value, encryption: e.target.value as WiFiData['encryption'] })}
      />

      {value.encryption !== 'nopass' && (
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={value.password}
            onChange={(e) => onChange({ ...value, password: e.target.value })}
            icon={<HiLockClosed className="h-5 w-5" />}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <HiEyeSlash className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
          </button>
        </div>
      )}

      <Checkbox
        label="Hidden network"
        checked={value.hidden}
        onChange={(e) => onChange({ ...value, hidden: (e.target as HTMLInputElement).checked })}
      />
    </div>
  );
}
