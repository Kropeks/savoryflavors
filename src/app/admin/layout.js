import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import AdminLayoutShell from '@/components/admin/AdminLayoutShell';

export default async function AdminLayout({ children }) {
  let session;
  try {
    session = await auth();
  } catch (error) {
    console.error('Error getting session:', error);
    redirect('/auth/login?error=SessionError');
  }
  
  if (!session?.user) {
    console.log('No user session found, redirecting to login');
    redirect('/auth/login?callbackUrl=/admin');
  }
  
  const userEmail = session.user.email?.toLowerCase();
  const userRole = session.user.role?.toLowerCase();
  const isAdminUser = userRole === 'admin' || userEmail === 'savoryadmin@example.com';
  
  console.log('Admin Access Check:', {
    userEmail,
    userRole,
    isAdminUser,
    hasSession: !!session,
    hasUser: !!session?.user
  });
  
  if (!isAdminUser) {
    console.log('Access denied - User is not an admin');
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light-100 via-soft-100 to-matte-100 dark:from-olive-950 dark:via-olive-900 dark:to-olive-800 text-foreground">
      <AdminLayoutShell>
        {children}
      </AdminLayoutShell>
    </div>
  );
}
