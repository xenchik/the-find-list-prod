// components/BagCard.tsx
import WishlistButton from './WishlistButton';

type Bag = {
  title?: string[];
  galleryURL?: string[];
  viewItemURL?: string[];
  [key: string]: any;
};

interface BagCardProps {
  bag: Bag;
  showWishlistIcon?: boolean;
}

export default function BagCard({ bag, showWishlistIcon = true }: BagCardProps) {
  const title = bag.title?.[0] || 'Untitled Bag';
  const image = bag.galleryURL?.[0] || '/placeholder.jpg';
  const viewUrl = bag.viewItemURL?.[0] || '#';

  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-lg"
      />
      <h3 className="mt-2 font-semibold text-lg line-clamp-2">{title}</h3>
      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline mt-2 inline-block"
      >
        View on eBay
      </a>

      {showWishlistIcon && (
        <div className="mt-2">
          <WishlistButton bag={bag} />
        </div>
      )}
    </div>
  );
}
