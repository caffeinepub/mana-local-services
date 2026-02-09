import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCreateWorkerProfile, useUpdateWorkerProfile } from '../../hooks/mutations/useWorkerProfile';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { WorkerProfile } from '../../backend';

const SERVICE_TYPES = ['Electrician', 'Plumber', 'AC Repair', 'Carpenter', 'Painter'];

interface WorkerProfileFormProps {
  existingProfile?: WorkerProfile;
}

export default function WorkerProfileForm({ existingProfile }: WorkerProfileFormProps) {
  const navigate = useNavigate();
  const [name, setName] = useState(existingProfile?.name || '');
  const [phone, setPhone] = useState(existingProfile?.phone || '');
  const [serviceType, setServiceType] = useState(existingProfile?.serviceType || '');
  const [area, setArea] = useState(existingProfile?.area || '');
  const [hourlyRate, setHourlyRate] = useState(existingProfile ? Number(existingProfile.hourlyRate).toString() : '');

  const createProfile = useCreateWorkerProfile();
  const updateProfile = useUpdateWorkerProfile();

  const isEditing = !!existingProfile;
  const mutation = isEditing ? updateProfile : createProfile;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name: name.trim(),
      phone: phone.trim(),
      serviceType,
      area: area.trim(),
      hourlyRate: BigInt(hourlyRate),
    };

    if (isEditing) {
      updateProfile.mutate(
        { id: existingProfile.id, data },
        {
          onSuccess: () => {
            navigate({ to: '/home' });
          },
        }
      );
    } else {
      createProfile.mutate(data, {
        onSuccess: () => {
          navigate({ to: '/home' });
        },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-base">Full Name *</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="h-12 text-base"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone" className="text-base">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 9876543210"
          className="h-12 text-base"
          required
        />
        <p className="text-xs text-muted-foreground">
          Include country code (e.g., +91 for India)
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="serviceType" className="text-base">Service Type *</Label>
        <Select value={serviceType} onValueChange={setServiceType} required>
          <SelectTrigger className="h-12 text-base">
            <SelectValue placeholder="Select service type" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_TYPES.map((type) => (
              <SelectItem key={type} value={type} className="text-base">
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="area" className="text-base">Service Area *</Label>
        <Input
          id="area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g., Koramangala, Bangalore"
          className="h-12 text-base"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="hourlyRate" className="text-base">Hourly Rate (₹) *</Label>
        <Input
          id="hourlyRate"
          type="number"
          value={hourlyRate}
          onChange={(e) => setHourlyRate(e.target.value)}
          placeholder="500"
          className="h-12 text-base"
          min="1"
          required
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full h-14 text-lg"
        disabled={mutation.isPending}
      >
        {mutation.isPending
          ? isEditing
            ? 'Updating...'
            : 'Creating...'
          : isEditing
          ? 'Update Profile'
          : 'Create Profile'}
      </Button>

      {mutation.isError && (
        <p className="text-sm text-destructive text-center bg-destructive/10 p-3 rounded-md">
          Failed to {isEditing ? 'update' : 'create'} profile. Please try again.
        </p>
      )}
    </form>
  );
}
