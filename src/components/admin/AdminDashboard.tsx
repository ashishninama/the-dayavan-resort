import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  Eye,
  ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Phone,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  WhatsAppIcon,
  X,
} from '../Icons';
import { BrandLogo } from '../BrandLogo';
import {
  ENQUIRY_TYPES,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryPhoto,
  type ResortInfo,
  type ReviewItem,
} from '../../data/resortData';
import {
  ENQUIRY_STATUSES,
  exportEnquiriesToCsv,
  type EnquiryRecord,
  type EnquiryStatus,
  type StoreState,
} from '../../store/resortStore';

type AdminTab = 'overview' | 'enquiries' | 'gallery' | 'reviews' | 'settings';

interface AdminDashboardProps {
  state: StoreState;
  onUpdateEnquiry: (id: string, patch: Partial<EnquiryRecord>) => void;
  onDeleteEnquiry: (id: string) => void;
  onAddEnquiry: (enquiry: Omit<EnquiryRecord, 'id' | 'createdAt'>) => void;
  onAddPhoto: (photo: Omit<GalleryPhoto, 'id'>) => void;
  onDeletePhoto: (id: string) => void;
  onAddReview: (review: Omit<ReviewItem, 'id'>) => void;
  onToggleReviewVisibility: (id: string) => void;
  onDeleteReview: (id: string) => void;
  onUpdateResortInfo: (info: ResortInfo) => void;
  onResetDemoData: () => void;
  onLogout: () => void;
  onBackToSite: () => void;
}

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: 'border-gold bg-gold-pale/60 text-forest-deep',
  Contacted: 'border-amber-700/30 bg-amber-50 text-amber-900',
  'Site Visit': 'border-purple-800/25 bg-purple-50 text-purple-900',
  Confirmed: 'border-emerald-800/30 bg-emerald-50 text-emerald-900',
  Closed: 'border-ivory-sand bg-ivory-warm text-ink-muted',
};

const SIDEBAR_ITEMS: { id: AdminTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'gallery', label: 'Gallery Manager', icon: ImageIcon },
  { id: 'reviews', label: 'Guest Reviews', icon: MessageSquareQuote },
  { id: 'settings', label: 'Resort Settings', icon: Settings },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  state,
  onUpdateEnquiry,
  onDeleteEnquiry,
  onAddEnquiry,
  onAddPhoto,
  onDeletePhoto,
  onAddReview,
  onToggleReviewVisibility,
  onDeleteReview,
  onUpdateResortInfo,
  onResetDemoData,
  onLogout,
  onBackToSite,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Enquiries filters & drawer
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | string>('All');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [showAddEnquiry, setShowAddEnquiry] = useState(false);
  const [walkinForm, setWalkinForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    eventType: 'Wedding Enquiry',
    expectedDate: '',
    guests: '',
    message: '',
    status: 'New' as EnquiryStatus,
    notes: '',
  });

  // Gallery form
  const [galleryFilter, setGalleryFilter] = useState<'All' | GalleryCategory>('All');
  const [photoForm, setPhotoForm] = useState({
    title: '',
    category: 'Resort Exterior' as GalleryCategory,
    url: '',
    alt: '',
  });

  // Reviews form
  const [reviewForm, setReviewForm] = useState({
    attribution: '',
    rating: 5,
    date: 'Recent Google Review',
    quote: '',
  });

  // Settings form
  const [settingsForm, setSettingsForm] = useState<ResortInfo>(state.resortInfo);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const selectedEnquiry = state.enquiries.find((e) => e.id === selectedEnquiryId) ?? null;

  const stats = useMemo(() => {
    const total = state.enquiries.length;
    const newCount = state.enquiries.filter((e) => e.status === 'New').length;
    const eventsCount = state.enquiries.filter(
      (e) => e.eventType === 'Wedding Enquiry' || e.eventType === 'Event Enquiry'
    ).length;
    const confirmedCount = state.enquiries.filter((e) => e.status === 'Confirmed').length;
    const byType = ENQUIRY_TYPES.map((type) => ({
      type: type.replace(' Enquiry', ''),
      count: state.enquiries.filter((e) => e.eventType === type).length,
    }));
    return { total, newCount, eventsCount, confirmedCount, byType };
  }, [state.enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.enquiries.filter((e) => {
      if (statusFilter !== 'All' && e.status !== statusFilter) return false;
      if (typeFilter !== 'All' && e.eventType !== typeFilter) return false;
      if (!q) return true;
      return (
        e.fullName.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.eventType.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q)
      );
    });
  }, [state.enquiries, searchQuery, statusFilter, typeFilter]);

  const filteredGallery =
    galleryFilter === 'All'
      ? state.gallery
      : state.gallery.filter((p) => p.category === galleryFilter);

  const handlePhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoForm((prev) => ({
          ...prev,
          url: reader.result as string,
          title: prev.title || file.name.replace(/\.[^.]+$/, ''),
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoForm.title.trim() || !photoForm.url.trim()) return;
    onAddPhoto({
      title: photoForm.title.trim(),
      category: photoForm.category,
      url: photoForm.url.trim(),
      alt: photoForm.alt.trim() || `${photoForm.title.trim()} at The Dayavan Resort`,
    });
    setPhotoForm({ title: '', category: 'Resort Exterior', url: '', alt: '' });
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.quote.trim() || !reviewForm.attribution.trim()) return;
    onAddReview({
      quote: reviewForm.quote.trim(),
      attribution: reviewForm.attribution.trim(),
      rating: reviewForm.rating,
      date: reviewForm.date.trim() || undefined,
      visible: true,
    });
    setReviewForm({ attribution: '', rating: 5, date: 'Recent Google Review', quote: '' });
  };

  const handleAddWalkinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkinForm.fullName.trim() || !walkinForm.phone.trim()) return;
    onAddEnquiry({
      ...walkinForm,
      source: 'Walk-in / Phone',
    });
    setWalkinForm({
      fullName: '',
      phone: '',
      email: '',
      eventType: 'Wedding Enquiry',
      expectedDate: '',
      guests: '',
      message: '',
      status: 'New',
      notes: '',
    });
    setShowAddEnquiry(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateResortInfo(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2600);
  };

  const whatsappReplyUrl = (enq: EnquiryRecord) => {
    const cleanPhone = enq.phone.replace(/\D/g, '');
    const number = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const text = `Hello ${enq.fullName}, thank you for contacting ${state.resortInfo.name} regarding your ${enq.eventType}${
      enq.expectedDate ? ` for ${enq.expectedDate}` : ''
    }. We would be glad to assist you with details and arrange a visit.`;
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-ivory text-ink lg:flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-forest-deep/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Royal Burgundy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between bg-forest-deep text-ivory transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-6">
            <BrandLogo tone="light" compact />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1 text-ivory/75 lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-4 pt-6">
            <p className="px-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-gold-light/70">
              Admin Workspace
            </p>
            <nav className="mt-3 space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-3 text-left text-[13px] transition-colors ${
                      active
                        ? 'border-l-2 border-gold bg-forest text-gold-light font-medium'
                        : 'border-l-2 border-transparent text-ivory/75 hover:bg-forest/50 hover:text-ivory'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {item.id === 'enquiries' && stats.newCount > 0 && (
                      <span className="bg-gold px-2 py-0.5 text-[10px] font-semibold text-forest-deep">
                        {stats.newCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="space-y-1 border-t border-ivory/10 p-4">
          <button
            type="button"
            onClick={onBackToSite}
            className="flex w-full items-center gap-3 px-3.5 py-2.5 text-[12.5px] text-ivory/80 transition-colors hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" />
            View Live Website
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 px-3.5 py-2.5 text-[12.5px] text-ivory/65 transition-colors hover:text-red-300"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ivory-sand bg-white px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 text-forest lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                The Dayavan Resort · Admin
              </p>
              <h1 className="font-serif text-2xl font-medium leading-tight text-forest sm:text-3xl">
                {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="hidden border border-ivory-sand px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:border-forest sm:inline-flex items-center gap-2"
            >
              <Eye className="h-3.5 w-3.5" />
              Live Site
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('enquiries');
                setShowAddEnquiry(true);
              }}
              className="inline-flex items-center gap-2 bg-forest px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-forest-soft"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Add Enquiry</span>
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 lg:p-10">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* KPI Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Total Enquiries', value: stats.total, sub: 'All time recorded' },
                  { label: 'New / Pending', value: stats.newCount, sub: 'Awaiting first response' },
                  { label: 'Weddings & Events', value: stats.eventsCount, sub: 'Celebration enquiries' },
                  { label: 'Confirmed', value: stats.confirmedCount, sub: 'Confirmed directly' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="border border-ivory-sand border-t-2 border-t-gold bg-white p-6"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                      {kpi.label}
                    </p>
                    <p className="mt-3 font-sans text-4xl font-semibold tabular-nums leading-none text-forest">
                      {kpi.value}
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                {/* Breakdown Chart */}
                <div className="border border-ivory-sand bg-white p-6 xl:col-span-5">
                  <div className="flex items-baseline justify-between border-b border-ivory-sand pb-4">
                    <h2 className="font-serif text-2xl text-forest">Enquiries by Type</h2>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      Live
                    </span>
                  </div>
                  <div className="mt-6 space-y-5">
                    {stats.byType.map((row) => {
                      const pct = stats.total > 0 ? Math.round((row.count / stats.total) * 100) : 0;
                      return (
                        <div key={row.type}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-ink">{row.type}</span>
                            <span className="text-ink-muted">
                              {row.count} ({pct}%)
                            </span>
                          </div>
                          <div className="mt-2 h-2 w-full bg-ivory-warm">
                            <div
                              className="h-full bg-forest transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-3 border-t border-ivory-sand pt-5 text-center">
                    <div className="bg-ivory-warm p-3.5">
                      <p className="font-serif text-2xl text-forest">{state.gallery.length}</p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        Gallery Photos
                      </p>
                    </div>
                    <div className="bg-ivory-warm p-3.5">
                      <p className="font-serif text-2xl text-forest">
                        {state.resortInfo.rating} / 5
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        Google Rating
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent Enquiries */}
                <div className="border border-ivory-sand bg-white p-6 xl:col-span-7">
                  <div className="flex items-baseline justify-between border-b border-ivory-sand pb-4">
                    <h2 className="font-serif text-2xl text-forest">Recent Enquiries</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('enquiries')}
                      className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark hover:text-forest"
                    >
                      View All →
                    </button>
                  </div>
                  <div className="mt-2 divide-y divide-ivory-sand">
                    {state.enquiries.slice(0, 5).map((enq) => (
                      <div
                        key={enq.id}
                        className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <p className="font-medium text-ink">{enq.fullName}</p>
                            <span
                              className={`border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] ${STATUS_BADGE[enq.status]}`}
                            >
                              {enq.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-ink-muted">
                            {enq.eventType}
                            {enq.expectedDate ? ` · ${enq.expectedDate}` : ''}
                            {enq.guests ? ` · ${enq.guests} guests` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={whatsappReplyUrl(enq)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-ivory-sand px-3 py-1.5 text-[10.5px] font-medium text-forest transition-colors hover:border-forest"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEnquiryId(enq.id);
                              setActiveTab('enquiries');
                            }}
                            className="border border-forest bg-forest px-3 py-1.5 text-[10.5px] font-medium text-ivory transition-colors hover:bg-forest-soft"
                          >
                            Manage
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ENQUIRIES TAB */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="flex flex-col gap-4 border border-ivory-sand bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search guest name, phone, ID, event..."
                    className="w-full border border-ivory-sand bg-ivory/40 py-2.5 pl-10 pr-4 text-sm focus:border-forest focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
                    className="border border-ivory-sand bg-ivory/40 px-3 py-2 text-xs text-ink focus:border-forest focus:outline-none"
                  >
                    <option value="All">All Statuses</option>
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="border border-ivory-sand bg-ivory/40 px-3 py-2 text-xs text-ink focus:border-forest focus:outline-none"
                  >
                    <option value="All">All Types</option>
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => exportEnquiriesToCsv(filteredEnquiries)}
                    className="inline-flex items-center gap-2 border border-forest px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-ivory"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>
              </div>

              {/* Enquiries Table */}
              <div className="overflow-x-auto border border-ivory-sand bg-white">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ivory-sand bg-ivory-warm text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                      <th className="px-5 py-3.5">Ref / Guest</th>
                      <th className="px-5 py-3.5">Type</th>
                      <th className="px-5 py-3.5">Expected Date</th>
                      <th className="px-5 py-3.5">Guests</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory-sand">
                    {filteredEnquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-ivory/60">
                        <td className="px-5 py-4">
                          <p className="font-medium text-ink">{enq.fullName}</p>
                          <p className="text-xs text-ink-muted">
                            {enq.id} · {enq.phone}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-xs text-ink-soft">{enq.eventType}</td>
                        <td className="px-5 py-4 text-xs text-ink-soft">
                          {enq.expectedDate || '—'}
                        </td>
                        <td className="px-5 py-4 text-xs text-ink-soft">{enq.guests || '—'}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-block border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] ${STATUS_BADGE[enq.status]}`}
                          >
                            {enq.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedEnquiryId(enq.id)}
                              className="border border-forest px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteEnquiry(enq.id)}
                              aria-label={`Delete enquiry ${enq.id}`}
                              className="p-1.5 text-ink-muted transition-colors hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredEnquiries.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-12 text-center text-sm italic text-ink-muted">
                          No enquiries match your current filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GALLERY MANAGER TAB */}
          {activeTab === 'gallery' && (
            <div className="space-y-8">
              {/* Add Photo Card */}
              <form
                onSubmit={handleAddPhotoSubmit}
                className="border border-ivory-sand bg-white p-6"
              >
                <h2 className="font-serif text-2xl text-forest">Add Photograph to Gallery</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Paste an image path/URL or upload a local file (saved in your browser for demo preview).
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    required
                    value={photoForm.title}
                    onChange={(e) => setPhotoForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Photo title *"
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                  <select
                    value={photoForm.category}
                    onChange={(e) =>
                      setPhotoForm((p) => ({ ...p, category: e.target.value as GalleryCategory }))
                    }
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  >
                    {GALLERY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={photoForm.url}
                    onChange={(e) => setPhotoForm((p) => ({ ...p, url: e.target.value }))}
                    placeholder="Image URL or /images/..."
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                  <label className="flex cursor-pointer items-center justify-center border border-dashed border-gold px-3.5 py-2.5 text-xs font-medium text-forest transition-colors hover:bg-ivory-warm">
                    <span>Upload Image File</span>
                    <input type="file" accept="image/*" onChange={handlePhotoFile} className="hidden" />
                  </label>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-forest px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-forest-soft"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Live Gallery
                  </button>
                </div>
              </form>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] ${
                      galleryFilter === cat
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-ivory-sand bg-white text-ink-soft hover:border-gold'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Photo Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGallery.map((photo) => (
                  <div
                    key={photo.id}
                    className="flex flex-col border border-ivory-sand bg-white"
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      className="aspect-[4/3] w-full object-cover bg-ivory-warm"
                    />
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg text-forest">{photo.title}</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-gold-dark">
                          {photo.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(photo.id)}
                        aria-label={`Remove ${photo.title}`}
                        className="shrink-0 border border-ivory-sand p-2 text-ink-muted transition-colors hover:border-red-700 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS MANAGER TAB */}
          {activeTab === 'reviews' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddReviewSubmit}
                className="border border-ivory-sand bg-white p-6"
              >
                <h2 className="font-serif text-2xl text-forest">Add Verified Guest Review</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Only add authentic verified guest feedback from Google or direct guest messages.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={reviewForm.attribution}
                    onChange={(e) => setReviewForm((r) => ({ ...r, attribution: e.target.value }))}
                    placeholder="Reviewer name & source *"
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm((r) => ({ ...r, rating: Number(e.target.value) }))
                    }
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} / 5 Stars
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={reviewForm.date}
                    onChange={(e) => setReviewForm((r) => ({ ...r, date: e.target.value }))}
                    placeholder="Date label (e.g. 2 months ago)"
                    className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={reviewForm.quote}
                  onChange={(e) => setReviewForm((r) => ({ ...r, quote: e.target.value }))}
                  placeholder="Exact guest review text *"
                  className="mt-4 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                />
                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-forest px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-forest-soft"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Publish Review
                  </button>
                </div>
              </form>

              <div className="divide-y divide-ivory-sand border border-ivory-sand bg-white">
                {state.reviews.map((review) => {
                  const isVisible = review.visible !== false;
                  return (
                    <div
                      key={review.id}
                      className={`flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start ${
                        isVisible ? '' : 'opacity-55'
                      }`}
                    >
                      <div className="max-w-2xl">
                        <div className="mb-2 flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < review.rating ? 'fill-gold text-gold' : 'text-ivory-sand'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="font-serif text-xl italic text-forest">
                          &ldquo;{review.quote}&rdquo;
                        </p>
                        <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                          {review.attribution} {review.date ? `· ${review.date}` : ''}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleReviewVisibility(review.id)}
                          className="border border-ivory-sand px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest hover:border-forest"
                        >
                          {isVisible ? 'Hide' : 'Show'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReview(review.id)}
                          aria-label="Delete review"
                          className="border border-ivory-sand p-2 text-ink-muted hover:border-red-700 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="max-w-3xl space-y-6 border border-ivory-sand bg-white p-7 sm:p-9"
            >
              <div className="border-b border-ivory-sand pb-4">
                <h2 className="font-serif text-3xl text-forest">Resort Information</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Updates here sync immediately across the public header, highlights, contact
                  section, WhatsApp buttons, and footer.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, name: e.target.value }))}
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Check-In Time
                  </label>
                  <input
                    type="text"
                    value={settingsForm.checkIn}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, checkIn: e.target.value }))}
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Phone Display
                  </label>
                  <input
                    type="text"
                    value={settingsForm.phoneDisplay}
                    onChange={(e) =>
                      setSettingsForm((s) => ({ ...s, phoneDisplay: e.target.value }))
                    }
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    WhatsApp Number (digits only)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.whatsappNumber}
                    onChange={(e) =>
                      setSettingsForm((s) => ({ ...s, whatsappNumber: e.target.value }))
                    }
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Google Rating
                  </label>
                  <input
                    type="text"
                    value={settingsForm.rating}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, rating: e.target.value }))}
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Exact Review Count
                  </label>
                  <input
                    type="text"
                    value={settingsForm.exactReviewCount}
                    onChange={(e) =>
                      setSettingsForm((s) => ({ ...s, exactReviewCount: e.target.value }))
                    }
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                  Full Address
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.address}
                  onChange={(e) => setSettingsForm((s) => ({ ...s, address: e.target.value }))}
                  className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory-sand pt-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-forest px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory hover:bg-forest-soft"
                >
                  {settingsSaved ? <Check className="h-4 w-4" /> : null}
                  {settingsSaved ? 'Saved Successfully' : 'Save Resort Settings'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetDemoData();
                    setSettingsForm(state.resortInfo);
                  }}
                  className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted underline underline-offset-4 hover:text-red-700"
                >
                  Reset Demo Data
                </button>
              </div>
            </form>
          )}
        </main>
      </div>

      {/* ENQUIRY DETAIL DRAWER */}
      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-forest-deep/60"
          onClick={() => setSelectedEnquiryId(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between border-b border-ivory-sand pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                    {selectedEnquiry.id} · {selectedEnquiry.source}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-forest">
                    {selectedEnquiry.fullName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiryId(null)}
                  className="p-1 text-ink-muted hover:text-forest"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <p>
                  <span className="text-ink-muted">Phone:</span>{' '}
                  <a href={`tel:${selectedEnquiry.phone}`} className="font-medium text-forest">
                    {selectedEnquiry.phone}
                  </a>
                </p>
                <p>
                  <span className="text-ink-muted">Email:</span>{' '}
                  {selectedEnquiry.email || 'Not provided'}
                </p>
                <p>
                  <span className="text-ink-muted">Type:</span> {selectedEnquiry.eventType}
                </p>
                <p>
                  <span className="text-ink-muted">Expected Date:</span>{' '}
                  {selectedEnquiry.expectedDate || 'Flexible / TBD'}
                </p>
                <p>
                  <span className="text-ink-muted">Guests:</span>{' '}
                  {selectedEnquiry.guests || 'Not specified'}
                </p>
                <div className="bg-ivory-warm p-4 text-xs leading-relaxed text-ink-soft">
                  <p className="mb-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Guest Message
                  </p>
                  {selectedEnquiry.message || 'No message provided.'}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Update Status
                  </label>
                  <select
                    value={selectedEnquiry.status}
                    onChange={(e) =>
                      onUpdateEnquiry(selectedEnquiry.id, {
                        status: e.target.value as EnquiryStatus,
                      })
                    }
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                    Internal Staff Notes
                  </label>
                  <textarea
                    rows={4}
                    value={selectedEnquiry.notes}
                    onChange={(e) =>
                      onUpdateEnquiry(selectedEnquiry.id, { notes: e.target.value })
                    }
                    placeholder="Add call notes, visit schedule, or menu requirements..."
                    className="mt-2 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-ivory-sand pt-5">
              <a
                href={`tel:${selectedEnquiry.phone}`}
                className="inline-flex items-center justify-center gap-2 border border-forest py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-forest hover:bg-ivory-warm"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <a
                href={whatsappReplyUrl(selectedEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-forest py-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-forest-soft"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ADD WALK-IN ENQUIRY MODAL */}
      {showAddEnquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/65 p-4"
          onClick={() => setShowAddEnquiry(false)}
        >
          <form
            onSubmit={handleAddWalkinSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-ivory-sand bg-white p-7 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ivory-sand pb-4">
              <h2 className="font-serif text-3xl text-forest">Log Walk-In / Phone Enquiry</h2>
              <button
                type="button"
                onClick={() => setShowAddEnquiry(false)}
                className="p-1 text-ink-muted hover:text-forest"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={walkinForm.fullName}
                onChange={(e) => setWalkinForm((f) => ({ ...f, fullName: e.target.value }))}
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number *"
                value={walkinForm.phone}
                onChange={(e) => setWalkinForm((f) => ({ ...f, phone: e.target.value }))}
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              />
              <select
                value={walkinForm.eventType}
                onChange={(e) => setWalkinForm((f) => ({ ...f, eventType: e.target.value }))}
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              >
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={walkinForm.expectedDate}
                onChange={(e) => setWalkinForm((f) => ({ ...f, expectedDate: e.target.value }))}
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              />
              <input
                type="number"
                placeholder="Estimated Guests"
                value={walkinForm.guests}
                onChange={(e) => setWalkinForm((f) => ({ ...f, guests: e.target.value }))}
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              />
              <select
                value={walkinForm.status}
                onChange={(e) =>
                  setWalkinForm((f) => ({ ...f, status: e.target.value as EnquiryStatus }))
                }
                className="border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
              >
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              placeholder="Enquiry notes / requirements"
              value={walkinForm.message}
              onChange={(e) => setWalkinForm((f) => ({ ...f, message: e.target.value }))}
              className="mt-4 w-full border border-ivory-sand bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
            />
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddEnquiry(false)}
                className="border border-ivory-sand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-forest px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-forest-soft"
              >
                Save Enquiry
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
