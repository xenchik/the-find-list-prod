// components/Header.tsx
import Link from 'next/link';
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';

export default function Header() {
  const supabase = useSupabaseClient();
  const user = useUser();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">The Find List</Link>
      <nav className="space-x-4">
        <Link href="/wishlist">Wishlist</Link>
        {user ? (
          <button onClick={handleLogout} className="text-blue-500">Logout</button>
        ) : (
          <Link href="/login" className="text-blue-500">Login</Link>
        )}
      </nav>
    </header>
  );
}
