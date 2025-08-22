import Header from "@/components/header";
import IconGenerator from "@/components/icon-generator";
import IconGallery from "@/components/icon-gallery";
import FeaturesSection from "@/components/features-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-gradient py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Create <span className="brand-gradient-text">Professional Icons</span> in Seconds
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transform your concepts into stunning vector icons with AI-powered design. Perfect for presentations, apps, and creative projects.
            </p>
          </div>

          <IconGenerator />
        </div>
      </section>

      <IconGallery />
      <FeaturesSection />
      <Footer />
    </div>
  );
}
