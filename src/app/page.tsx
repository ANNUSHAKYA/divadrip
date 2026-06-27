import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { Trending } from "@/components/Trending";
import { NewArrivals } from "@/components/NewArrivals";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { PromoBanner } from "@/components/PromoBanner";
import { InstagramGrid } from "@/components/InstagramGrid";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchOverlay } from "@/components/SearchOverlay";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-primary-bg">
      {/* Navigation Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero />
        <Categories />
        <Trending />
        <WhyChooseUs />
        <NewArrivals />
        <PromoBanner />
        <InstagramGrid />
        <Testimonials />
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchOverlay />
    </div>
  );
}
