import React from 'react';
import { LanguageProvider, useApp } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { IntroCurtain } from './components/IntroCurtain';
import { CustomCursor } from './components/CustomCursor';
import { FilmGrainOverlay, FloatingWhatsApp } from './components/Motifs';
import { HomePage } from './pages/HomePage';
import { DestinationPage } from './pages/DestinationPage';
import { TripsPage } from './pages/TripsPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { OpenTripsPage } from './pages/OpenTripsPage';
import { OpenTripDetailPage } from './pages/OpenTripDetailPage';
import { OpenTripJoinPage } from './pages/OpenTripJoinPage';
import { CustomTripPage } from './pages/CustomTripPage';
import { TripIdeasPage } from './pages/TripIdeasPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { StoriesPage } from './pages/StoriesPage';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  JournalDetailPage,
  JournalPage,
  PrivacyPage,
  TermsPage,
} from './pages/InfoPages';

const RouterView: React.FC = () => {
  const { segments, lang, navigate } = useApp();
  const [root, second, third] = segments;

  if (!root) {
    return <HomePage />;
  }

  if ((root === 'destinasi' || root === 'destinations') && second) {
    return <DestinationPage slug={second} />;
  }

  if (root === 'paket' || root === 'trips') {
    return second ? <PackageDetailPage slug={second} /> : <TripsPage />;
  }

  if (root === 'open-trip' || root === 'open-trips') {
    if (second && (third === 'daftar' || third === 'join')) {
      return <OpenTripJoinPage slug={second} />;
    }
    return second ? <OpenTripDetailPage slug={second} /> : <OpenTripsPage />;
  }

  if (root === 'rancang-trip' || root === 'plan-my-trip') {
    return <CustomTripPage />;
  }

  if (root === 'ide-trip' || root === 'trip-ideas') {
    return <TripIdeasPage />;
  }

  if (root === 'cara-kerja' || root === 'how-we-work') {
    return <HowWeWorkPage />;
  }

  if (root === 'cerita-tamu' || root === 'stories') {
    return <StoriesPage />;
  }

  if (root === 'tentang-kami' || root === 'about') {
    return <AboutPage />;
  }

  if (root === 'kontak' || root === 'contact') {
    return <ContactPage />;
  }

  if (root === 'faq') {
    return <FaqPage />;
  }

  if (root === 'jurnal' || root === 'journal') {
    return second ? <JournalDetailPage slug={second} /> : <JournalPage />;
  }

  if (root === 'kebijakan-privasi' || root === 'privacy-policy') {
    return <PrivacyPage />;
  }

  if (root === 'syarat-ketentuan' || root === 'terms-and-conditions') {
    return <TermsPage />;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold text-[#231917]">
        {lang === 'id' ? 'Halaman tidak ditemukan' : 'Page not found'}
      </h1>
      <p className="mt-3 text-sm text-[#6B5A55]">
        {lang === 'id'
          ? 'Tautan yang Anda buka mungkin sudah dipindahkan.'
          : 'The link you opened may have moved.'}
      </p>
      <button
        type="button"
        onClick={() => navigate('')}
        className="mt-6 rounded-xl bg-[#C82F1B] px-5 py-2.5 text-sm font-medium text-[#FFF8F0]"
      >
        {lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
      </button>
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <div className="flex min-h-screen flex-col bg-[#FFF8F0] text-[#231917]">
          <FilmGrainOverlay />
          <IntroCurtain />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">
            <RouterView />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}
