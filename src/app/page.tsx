import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategoryGrid from "@/components/home/CategoryGrid";
import Promotion from "@/components/home/Promotion";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-black">
      <Navbar />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Featured Products */}
        <FeaturedProducts />

        {/* Section 3: Shop by Category */}
        <CategoryGrid />

        {/* Section 4: Limited Edition Promotion */}
        <Promotion />

        {/* Section 5: Community & Newsletter */}
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
