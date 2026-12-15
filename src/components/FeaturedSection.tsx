import { DishOrbitCarousel } from '@/components/ui/dish-orbit-carousel';
import { FEATURED_DISHES } from '@/data/featured';
import type { MenuCategory } from '@/data/menu';

interface FeaturedSectionProps {
  onJumpToDish: (category: MenuCategory, dishId: string) => void;
  onReserveDish: (dishLabel: string) => void;
}

export function FeaturedSection({
  onJumpToDish,
  onReserveDish,
}: FeaturedSectionProps) {
  return (
    <section
      id="destacados"
      className="relative -mt-px bg-linear-to-b from-[#F4F7FA] via-[#8DB9D6] to-[#183526] text-[#FAF6EE] no-print"
    >
      <DishOrbitCarousel
        dishes={FEATURED_DISHES}
        height="100svh"
        loop={false}
        videoBackdrop="/videos/italian-coast.mp4"
        videoPoster="/images/posters/italian-coast-poster.jpg"
        primaryActionLabel="Ver en la carta"
        secondaryActionLabel="Reservar mesa"
        onPlay={(_dish, idx) => {
          const item = FEATURED_DISHES[idx];
          if (item) {
            onJumpToDish(item.category, item.menuItemId);
          }
        }}
        onOrder={(dish) => {
          onReserveDish(`${dish.title} ${dish.subtitle}`);
        }}
      />
    </section>
  );
}
