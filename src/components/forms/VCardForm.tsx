import { HiUser, HiPhone, HiEnvelope, HiBuildingOffice2, HiMapPin, HiGlobeAlt } from 'react-icons/hi2';
import { Input, TextArea } from '../ui';

export interface VCardData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  org: string;
  title: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  website: string;
  notes: string;
}

interface VCardFormProps {
  value: VCardData;
  onChange: (value: VCardData) => void;
}

export function VCardForm({ value, onChange }: VCardFormProps) {
  const update = (field: keyof VCardData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...value, [field]: e.target.value });

  return (
    <div className="space-y-6">
      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-gray-800">Personal</legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="First Name" value={value.firstName} onChange={update('firstName')} icon={<HiUser className="h-5 w-5" />} />
          <Input label="Last Name" value={value.lastName} onChange={update('lastName')} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Phone" type="tel" value={value.phone} onChange={update('phone')} icon={<HiPhone className="h-5 w-5" />} />
          <Input label="Email" type="email" value={value.email} onChange={update('email')} icon={<HiEnvelope className="h-5 w-5" />} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-gray-800">Organization</legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Organization" value={value.org} onChange={update('org')} icon={<HiBuildingOffice2 className="h-5 w-5" />} />
          <Input label="Job Title" value={value.title} onChange={update('title')} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-gray-800">Address</legend>
        <Input label="Street Address" value={value.street} onChange={update('street')} icon={<HiMapPin className="h-5 w-5" />} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="City" value={value.city} onChange={update('city')} />
          <Input label="State" value={value.state} onChange={update('state')} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Zip Code" value={value.zip} onChange={update('zip')} />
          <Input label="Country" value={value.country} onChange={update('country')} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-gray-800">Other</legend>
        <Input label="Website" type="url" placeholder="https://example.com" value={value.website} onChange={update('website')} icon={<HiGlobeAlt className="h-5 w-5" />} />
        <TextArea label="Notes" value={value.notes} onChange={update('notes')} rows={3} />
      </fieldset>
    </div>
  );
}
