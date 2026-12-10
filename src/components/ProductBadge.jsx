import { Award, Crown, Flame, Gem, Heart, Sparkles, Star, ThumbsUp } from 'lucide-react';

export const BADGES = {
  recommended: { label: 'Our Recommendation', icon: ThumbsUp },
  top: { label: 'Top Rated', icon: Star },
  valentine: { label: "Valentine's Special", icon: Heart },
  new: { label: 'New Arrival', icon: Sparkles },
  bestseller: { label: 'Best Seller', icon: Award },
  trending: { label: 'Trending', icon: Flame },
  bridal: { label: 'Bridal Special', icon: Gem },
  exclusive: { label: 'Exclusive Collection', icon: Crown },
};

export default function ProductBadge({ type }) {
  const b = BADGES[type];
  if (!b) return null;
  const Icon = b.icon;
  return (
    <span className={`pbadge pbadge-${type}`}>
      <Icon size={11} strokeWidth={2.4} fill={type === 'valentine' || type === 'top' ? 'currentColor' : 'none'} />
      {b.label}
    </span>
  );
}
