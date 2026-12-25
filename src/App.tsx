import { useCallback, useEffect, useRef, useState } from 'react';
import ActionToast, { type ToastData } from './components/ActionToast';
import FaqSection from './components/FaqSection';
import FloatingMascot from './components/FloatingMascot';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MobileStickyBar from './components/MobileStickyBar';
import Navbar from './components/Navbar';
import OrderForm from './components/OrderForm';
import OrderSteps from './components/OrderSteps';
import Portfolio from './components/Portfolio';
import ServicesPricing from './components/ServicesPricing';
import TrustFeatures from './components/TrustFeatures';
import type { ServiceCategoryId, ServicePackage } from './data/services';
import { initialOrderValues, type OrderFormValues } from './lib/order';

export default function App() {
  const [orderValues, setOrderValues] = useState<OrderFormValues>(initialOrderValues);
  const [selectionKey, setSelectionKey] = useState(0);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [isPastHero, setIsPastHero] = useState(false);

  const toastTimerRef = useRef<number | undefined>(undefined);
  const scrollTimerRef = useRef<number | undefined>(undefined);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== undefined) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== undefined) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast((prev) => ({
      id: (prev?.id ?? 0) + 1,
      message,
    }));
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    const checkScrollPastHero = () => {
      const heroEl = document.getElementById('top');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsPastHero(rect.bottom <= 80);
    };

    checkScrollPastHero();
    window.addEventListener('scroll', checkScrollPastHero, { passive: true });
    window.addEventListener('resize', checkScrollPastHero, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScrollPastHero);
      window.removeEventListener('resize', checkScrollPastHero);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== undefined) window.clearTimeout(toastTimerRef.current);
      if (scrollTimerRef.current !== undefined) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleSelectPackage = (categoryId: ServiceCategoryId, pkg: ServicePackage) => {
    setOrderValues((prev) => {
      const sameCategory = prev.category === categoryId;
      if (pkg.isAddon) {
        return { ...prev, category: categoryId, packageId: sameCategory ? prev.packageId : '', withAddon: true };
      }
      return {
        ...prev,
        category: categoryId,
        packageId: pkg.id,
        withAddon: categoryId === 'mahasiswa' && sameCategory ? prev.withAddon : false,
      };
    });
    setSelectionKey((prev) => prev + 1);
    showToast('Sip! Paket terpilih sudah masuk ke form.');

    if (scrollTimerRef.current !== undefined) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 160);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <ActionToast toast={toast} onDismiss={dismissToast} />
      <main className="flex-1">
        <Hero />
        <ServicesPricing
          selectedCategory={orderValues.category}
          selectedPackageId={orderValues.packageId}
          addonSelected={orderValues.withAddon}
          onSelectPackage={handleSelectPackage}
        />
        <TrustFeatures />
        <Portfolio />
        <OrderSteps />
        <FaqSection />
        <OrderForm values={orderValues} onChange={setOrderValues} selectionKey={selectionKey} onNotify={showToast} />
      </main>
      <Footer />
      <FloatingMascot elevatedOnMobile={isPastHero} />
      <MobileStickyBar visible={isPastHero} />
    </div>
  );
}
