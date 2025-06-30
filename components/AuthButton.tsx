// components/AuthButton.tsx
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';
import { useRouter } from 'next/router';

export default function AuthButton() {
  const supabase = useSupabaseClient();
  const user = useUser();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (user) {
    return (
      <button onClick={handleLogout} className="text-sm text-red-500 underline">
        Logout
      </button>
    );
  }

  return (
    <button
      onClick={() => router.push('/login')}
      className="text-sm text-blue-500 underline"
    >
      Login / Signup
    </button>
  );
}
