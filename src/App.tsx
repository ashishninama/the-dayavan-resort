import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HighlightRibbon } from './components/HighlightRibbon';
import { AboutSection } from './components/AboutSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { WeddingsSection } from './components/WeddingsSection';
import { AccommodationSection } from './components/AccommodationSection';
import { DiningSection } from './components/DiningSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuickActionDock } from './components/QuickActionDock';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import {
  getDefaultState,
  isAdminAuthenticated,
  loadStoreState,
  saveStoreState,
  setAdminAuthenticated,
  type EnquiryRecord,
  type StoreState,
} from './store/resortStore';
import type { GalleryPhoto, ResortInfo, ReviewItem } from './data/resortData';

export default function App() {
  const [store, setStore] = useState<StoreState>(() => loadStoreState());
  const [selectedEnquiryType, setSelectedEnquiryType] = useState('Wedding Enquiry');
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.hash === '#admin' || window.location.pathname === '/admin'
  );
  const [isAuthed, setIsAuthed] = useState(() => isAdminAuthenticated());

  useEffect(() => {
    saveStoreState(store);
  }, [store]);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(window.location.hash === '#admin' || window.location.pathname === '/admin');
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0 });
  };

  const backToSite = () => {
    if (window.location.hash === '#admin') {
      window.location.hash = '#home';
    }
    setIsAdminRoute(false);
    window.scrollTo({ top: 0 });
  };

  const handleEnquireClick = (type: string) => {
    setSelectedEnquiryType(type);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const addEnquiry = (enquiry: Omit<EnquiryRecord, 'id' | 'createdAt'>) => {
    setStore((prev) => {
      const nextNum = 1001 + prev.enquiries.length + Math.floor(Math.random() * 5);
      const record: EnquiryRecord = {
        ...enquiry,
        id: `ENQ-${nextNum}`,
        createdAt: new Date().toISOString(),
      };
      return { ...prev, enquiries: [record, ...prev.enquiries] };
    });
  };

  const updateEnquiry = (id: string, patch: Partial<EnquiryRecord>) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const deleteEnquiry = (id: string) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
  };

  const addPhoto = (photo: Omit<GalleryPhoto, 'id'>) => {
    setStore((prev) => ({
      ...prev,
      gallery: [{ ...photo, id: `gal-${Date.now()}` }, ...prev.gallery],
    }));
  };

  const deletePhoto = (id: string) => {
    setStore((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((p) => p.id !== id),
    }));
  };

  const addReview = (review: Omit<ReviewItem, 'id'>) => {
    setStore((prev) => ({
      ...prev,
      reviews: [{ ...review, id: `rev-${Date.now()}` }, ...prev.reviews],
    }));
  };

  const toggleReviewVisibility = (id: string) => {
    setStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.id === id ? { ...r, visible: r.visible === false } : r
      ),
    }));
  };

  const deleteReview = (id: string) => {
    setStore((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
  };

  const updateResortInfo = (info: ResortInfo) => {
    setStore((prev) => ({ ...prev, resortInfo: info }));
  };

  const resetDemoData = () => {
    setStore(getDefaultState());
  };

  // Admin Login / Dashboard View
  if (isAdminRoute) {
    if (!isAuthed) {
      return (
        <AdminLogin
          onLoginSuccess={() => {
            setAdminAuthenticated(true);
            setIsAuthed(true);
          }}
          onBackToSite={backToSite}
        />
      );
    }
    return (
      <AdminDashboard
        state={store}
        onUpdateEnquiry={updateEnquiry}
        onDeleteEnquiry={deleteEnquiry}
        onAddEnquiry={addEnquiry}
        onAddPhoto={addPhoto}
        onDeletePhoto={deletePhoto}
        onAddReview={addReview}
        onToggleReviewVisibility={toggleReviewVisibility}
        onDeleteReview={deleteReview}
        onUpdateResortInfo={updateResortInfo}
        onResetDemoData={resetDemoData}
        onLogout={() => {
          setAdminAuthenticated(false);
          setIsAuthed(false);
        }}
        onBackToSite={backToSite}
      />
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar onEnquireClick={handleEnquireClick} onOpenAdmin={openAdmin} />
      <main>
        <HeroSection onPlanEvent={() => handleEnquireClick('Event Enquiry')} />
        <HighlightRibbon />
        <AboutSection />
        <ExperiencesSection onEnquireClick={handleEnquireClick} />
        <WeddingsSection onEnquireClick={handleEnquireClick} />
        <AccommodationSection onEnquireClick={handleEnquireClick} />
        <DiningSection onEnquireClick={handleEnquireClick} />
        <GallerySection photos={store.gallery} />
        <WhyChooseUsSection />
        <ReviewsSection
          reviews={store.reviews.filter((r) => r.visible !== false)}
          resortInfo={store.resortInfo}
        />
        <ContactSection
          selectedEnquiryType={selectedEnquiryType}
          onSelectEnquiryType={setSelectedEnquiryType}
          resortInfo={store.resortInfo}
          onSubmitEnquiry={(payload) =>
            addEnquiry({
              ...payload,
              status: 'New',
              notes: '',
              source: 'Website',
            })
          }
        />
      </main>
      <Footer resortInfo={store.resortInfo} onOpenAdmin={openAdmin} />
      <QuickActionDock resortInfo={store.resortInfo} onEnquireClick={handleEnquireClick} />
    </div>
  );
}
