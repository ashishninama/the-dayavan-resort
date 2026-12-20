import {
  GALLERY_PHOTOS,
  GOOGLE_REVIEWS,
  RESORT_INFO,
  type GalleryPhoto,
  type ResortInfo,
  type ReviewItem,
} from '../data/resortData';

export type EnquiryStatus = 'New' | 'Contacted' | 'Site Visit' | 'Confirmed' | 'Closed';

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Site Visit',
  'Confirmed',
  'Closed',
];

export interface EnquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  expectedDate: string;
  guests: string;
  message: string;
  status: EnquiryStatus;
  notes: string;
  createdAt: string;
  source: 'Website' | 'Walk-in / Phone';
}

export interface StoreState {
  resortInfo: ResortInfo;
  gallery: GalleryPhoto[];
  reviews: ReviewItem[];
  enquiries: EnquiryRecord[];
}

const STORAGE_KEY = 'dayavan_resort_admin_state_v1';
const AUTH_KEY = 'dayavan_resort_admin_auth_v1';

// Clearly labeled client-side demo credentials for managing the resort dashboard
export const ADMIN_DEMO_CREDENTIALS = {
  email: 'admin@dayavanresort.com',
  password: 'dayavan2026',
};

const SEED_ENQUIRIES: EnquiryRecord[] = [
  {
    id: 'ENQ-1004',
    fullName: 'Priya & Rohan Desai',
    phone: '+91 98250 11223',
    email: 'rohan.desai@example.com',
    eventType: 'Wedding Enquiry',
    expectedDate: '2027-02-14',
    guests: '650',
    message: 'Looking to arrange wedding ceremony and evening reception with pure vegetarian menu.',
    status: 'Site Visit',
    notes: 'Scheduled property walkthrough for Saturday 5:00 PM.',
    createdAt: '2026-12-19T14:20:00.000Z',
    source: 'Website',
  },
  {
    id: 'ENQ-1003',
    fullName: 'Harshil Patel',
    phone: '+91 99090 44556',
    email: 'harshil.p@example.com',
    eventType: 'Event Enquiry',
    expectedDate: '2027-01-18',
    guests: '220',
    message: 'Corporate annual dinner & team celebration near SP Ring Road.',
    status: 'Contacted',
    notes: 'Shared dining menu options over WhatsApp.',
    createdAt: '2026-12-18T10:05:00.000Z',
    source: 'Website',
  },
  {
    id: 'ENQ-1002',
    fullName: 'Meena Shah',
    phone: '+91 98791 77882',
    email: '',
    eventType: 'Room Enquiry',
    expectedDate: '2027-01-25',
    guests: '16',
    message: 'Need room availability confirmation for family guests attending a nearby function.',
    status: 'New',
    notes: '',
    createdAt: '2026-12-20T03:15:00.000Z',
    source: 'Walk-in / Phone',
  },
  {
    id: 'ENQ-1001',
    fullName: 'Kiranbhai Modi',
    phone: '+91 98240 66321',
    email: 'kiran.modi@example.com',
    eventType: 'Dining Enquiry',
    expectedDate: '2026-12-28',
    guests: '35',
    message: 'Family anniversary dinner enquiry for pure vegetarian North Indian & Chinese spread.',
    status: 'Confirmed',
    notes: 'Table layout & menu preference confirmed directly with family.',
    createdAt: '2026-12-16T09:40:00.000Z',
    source: 'Website',
  },
];

export function getDefaultState(): StoreState {
  return {
    resortInfo: { ...RESORT_INFO },
    gallery: GALLERY_PHOTOS.map((g) => ({ ...g })),
    reviews: GOOGLE_REVIEWS.map((r) => ({ ...r, visible: r.visible ?? true })),
    enquiries: SEED_ENQUIRIES.map((e) => ({ ...e })),
  };
}

export function loadStoreState(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    const defaults = getDefaultState();
    return {
      resortInfo: { ...defaults.resortInfo, ...(parsed.resortInfo ?? {}) },
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : defaults.reviews,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : defaults.enquiries,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveStoreState(state: StoreState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota issues
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    return window.localStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value: boolean): void {
  try {
    if (value) {
      window.localStorage.setItem(AUTH_KEY, 'true');
    } else {
      window.localStorage.removeItem(AUTH_KEY);
    }
  } catch {
    // Ignore storage issues
  }
}

export function exportEnquiriesToCsv(enquiries: EnquiryRecord[]): void {
  const headers = [
    'ID',
    'Full Name',
    'Phone',
    'Email',
    'Event Type',
    'Expected Date',
    'Guests',
    'Status',
    'Source',
    'Created At',
    'Message',
    'Staff Notes',
  ];
  const escape = (val: string) => `"${(val ?? '').replace(/"/g, '""')}"`;
  const rows = enquiries.map((e) =>
    [
      e.id,
      e.fullName,
      e.phone,
      e.email,
      e.eventType,
      e.expectedDate,
      e.guests,
      e.status,
      e.source,
      e.createdAt,
      e.message,
      e.notes,
    ]
      .map(escape)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `dayavan-resort-enquiries-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
