import { TextArea } from '../ui';

interface TextFormProps {
  value: string;
  onChange: (value: string) => void;
}

export function TextForm({ value, onChange }: TextFormProps) {
  return (
    <div className="space-y-4">
      <TextArea
        label="Text"
        placeholder="Enter any text..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
      />
    </div>
  );
}
