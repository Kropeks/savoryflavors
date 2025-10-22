'use client';

import { useCallback, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { cn } from '@/lib/utils';

export default function AdminLayoutShell({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  useEffect(() => {
    if (!isSidebarOpen) {
      return undefined;
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isSidebarOpen);
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isSidebarOpen]);

  return (
    <div className="relative flex min-h-screen">
      <AdminSidebar
        className={cn(
          'fixed inset-y-0 left-0 z-40 h-full transition-transform duration-300 ease-in-out lg:static lg:h-screen lg:translate-x-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
        onNavigate={closeSidebar}
      />

      {isSidebarOpen ? (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      ) : null}

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-olive-200/60 bg-white/85 px-4 py-3 shadow-sm backdrop-blur dark:border-olive-900/50 dark:bg-olive-950/70 lg:hidden">
          <button
            type="button"
            onClick={toggleSidebar}
            className="inline-flex items-center justify-center rounded-md border border-olive-300/80 bg-white/90 p-2 text-olive-700 shadow-sm transition hover:bg-white"
            aria-expanded={isSidebarOpen}
            aria-controls="admin-sidebar"
            aria-label="Toggle admin navigation"
          >
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <span className="text-base font-semibold tracking-wide text-olive-900 dark:text-white/90">Admin Panel</span>
        </header>
        <main className="flex-1 overflow-y-auto bg-white/90 dark:bg-gray-950/60 lg:border-l lg:border-white/40 lg:shadow-[0_20px_45px_rgba(107,142,35,0.12)] lg:dark:border-olive-900/40">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
