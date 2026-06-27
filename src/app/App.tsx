import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategorySection } from './components/CategorySection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { StorySection } from './components/StorySection';
import { ReviewsSection } from './components/ReviewsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-['Inter']">
      <Header />
      <main>
        <HeroSection />
        <CategorySection />
        <FeaturedProducts />
        <StorySection />
        <ReviewsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
