// components/WishlistButton.tsx
import { useUser, useSupabaseClient } from '@supabase/auth-helpers-react';
import { useState, useEffect } from 'react';

export default function WishlistButton({ bag }: { bag: any }) {
  const user = useUser();
  const supabase = useSupabaseClient();
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    if (!user) return;
    const checkWishlist = async () => {
      const { data } = await supabase
        .from('wishlist')
        .select('id')
        .eq('user_id', user.id)
        .eq('bag_id', bag.id)
        .single();
      setIsWishlisted(!!data);
    };
    checkWishlist();
  }, [user, bag.id]);

  const toggleWishlist = async () => {
    if (!user) return alert('Please log in first');

    if (isWishlisted) {
      await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('bag_id', bag.id);
      setIsWishlisted(false);
    } else {
      await supabase.from('wishlist').insert({
        user_id: user.id,
        bag_id: bag.id,
        title: bag.title,
        image: bag.image,
        brand: bag.brand,
        source_url: bag.url,
      });
      setIsWishlisted(true);
    }
  };

  return (
    <button onClick={toggleWishlist} className="text-xl">
      {isWishlisted ? '❤️' : '🤍'}
    </button>
  );
}
