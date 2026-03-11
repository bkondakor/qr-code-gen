import { HiCalendarDays, HiMapPin } from 'react-icons/hi2';
import { Input, TextArea } from '../ui';

export interface EventData {
  summary: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface EventFormProps {
  value: EventData;
  onChange: (value: EventData) => void;
}

export function EventForm({ value, onChange }: EventFormProps) {
  const update = (field: keyof EventData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [field]: e.target.value });

  return (
    <div className="space-y-4">
      <Input
        label="Event Name"
        placeholder="Meeting, Birthday Party, etc."
        value={value.summary}
        onChange={update('summary')}
        icon={<HiCalendarDays className="h-5 w-5" />}
      />
      <Input
        label="Location"
        placeholder="123 Main St, City"
        value={value.location}
        onChange={update('location')}
        icon={<HiMapPin className="h-5 w-5" />}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Start Date & Time"
          type="datetime-local"
          value={value.startDate}
          onChange={update('startDate')}
        />
        <Input
          label="End Date & Time"
          type="datetime-local"
          value={value.endDate}
          onChange={update('endDate')}
        />
      </div>
      <TextArea
        label="Description"
        placeholder="Event details..."
        value={value.description}
        onChange={update('description')}
        rows={3}
      />
    </div>
  );
}
