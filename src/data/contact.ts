/**
 * Contact page data interfaces (FR-09, S-09).
 * Info block (email/phone/address) + form labels.
 */
export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
}

export interface ContactInfoItem {
  id: string;
  icon: 'mail' | 'phone' | 'map-pin';
  label: string;
  value: string;
}