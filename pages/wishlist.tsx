// pages/wishlist.tsx
import { useEffect, useState } from 'react';
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';
import Header from '../components/Header';
import BagCard from '../components/BagCard';

export default function WishlistPage() {
  const supabase = useSupabaseClient();
  const user = useUser();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchWishlist = async () => {
      const { data, error } = await supabase
        .from('wishlist')
        .select('*')
        .eq('user_id', user.id);
      if (!error) setWishlist(data);
    };

    fetchWishlist();
  }, [user, supabase]);

  if (!user) {
    return (
      <>
        <Header />
        <div className="p-4 text-center text-xl">Please log in to view your wishlist.</div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="p-4">
        <h1 className="text-2xl mb-4">Your Wishlist</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlist.map((bag) => (
            <BagCard key={bag.id} bag={bag} showWishlistIcon={false} />
          ))}
        </div>
      </div>
    </>
  );
}
