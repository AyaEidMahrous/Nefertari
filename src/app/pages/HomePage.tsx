import { HeroSection } from '../components/HeroSection';
import { CategorySection } from '../components/CategorySection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { StorySection } from '../components/StorySection';
import { ReviewsSection } from '../components/ReviewsSection';
import { NewsletterSection } from '../components/NewsletterSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <StorySection />
      <ReviewsSection />
      <NewsletterSection />
    </main>
  );
}
