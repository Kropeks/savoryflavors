'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { LayoutDashboard, Users, Utensils, ShieldCheck, BarChart2, Bell, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Manage Recipes', href: '/admin/recipes', icon: Utensils },
  { name: 'Manage Users', href: '/admin/users', icon: Users },
  { name: 'Subscriptions', href: '/admin/subscriptions', icon: ShieldCheck },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart2 },
  { name: 'Reports', href: '/admin/reports', icon: Bell },
  { name: 'Broadcast Message', href: '/admin/notifications', icon: Bell },
  { name: 'Refunds', href: '/admin/refunds', icon: Settings },
];

export default function AdminSidebar({ className, onNavigate }) {
  const pathname = usePathname();
  const handleLogout = () => {
    signOut({ callbackUrl: '/auth/login' });
    onNavigate?.();
  };
  const handleNavigate = () => {
    onNavigate?.();
  };

  return (
    <div
      id="admin-sidebar"
      className={cn(
        'flex w-full max-w-xs flex-col bg-gradient-to-b from-olive-700 via-olive-600 to-olive-500 text-white shadow-[0_10px_35px_rgba(107,142,35,0.35)] sm:max-w-sm lg:w-64 lg:h-screen lg:sticky lg:top-0',
        className,
      )}
    >
      <div className="border-b border-white/20 px-5 py-4 sm:py-5">
        <h1 className="text-lg font-heading font-semibold tracking-wide sm:text-xl">Admin Dashboard</h1>
        <p className="mt-1 text-xs text-white/80 sm:text-sm">SavoryFlavors Control Center</p>
      </div>
      <nav className="flex-1 min-h-0 overflow-y-auto px-4 py-4 sm:px-5">
        <ul className="space-y-1.5 sm:space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 sm:text-base ${
                    isActive
                      ? 'bg-white text-olive-700 shadow-lg shadow-black/10'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`}
                  onClick={handleNavigate}
                >
                  <item.icon
                    className={`h-5 w-5 ${
                      isActive ? 'text-olive-600' : 'text-white/70 group-hover:text-white'
                    }`}
                  />
                  <span className={`font-medium ${isActive ? 'text-olive-700' : ''}`}>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto border-t border-white/10 bg-olive-800/30 px-4 py-4 backdrop-blur-sm sm:px-5">
        <div className="space-y-2.5 sm:space-y-3">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-sm font-medium text-olive-600 transition-colors hover:bg-white/90 hover:text-olive-700 sm:text-base"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/20 hover:text-white sm:text-base"
            onClick={handleNavigate}
          >
            Back to Main Site
          </Link>
        </div>
      </div>
    </div>
  );
}
