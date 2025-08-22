import { Wand2, Layers, Clock, Palette, Download, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Wand2,
    title: "AI-Powered Design",
    description: "Advanced AI refines your concepts into professional, pixel-perfect icon descriptions for optimal results.",
    gradient: "from-brand-indigo to-brand-purple",
  },
  {
    icon: Layers,
    title: "Vector Quality",
    description: "Generate crisp, scalable vector icons perfect for any size - from favicons to billboard graphics.",
    gradient: "from-brand-emerald to-green-500",
  },
  {
    icon: Clock,
    title: "Lightning Fast",
    description: "From concept to final icon in seconds. No more waiting hours for designers or struggling with complex tools.",
    gradient: "from-brand-orange to-red-500",
  },
  {
    icon: Palette,
    title: "Professional Styles",
    description: "Consistent, modern design language that works perfectly in presentations, apps, and marketing materials.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Download,
    title: "Multiple Formats",
    description: "Download your icons in PNG, SVG, and other formats. Perfect for web, print, and application development.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Shield,
    title: "Commercial License",
    description: "Full commercial rights included. Use your generated icons in client work, products, and commercial projects.",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="heading-features">
            Why Choose IconCraft AI?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional-grade icons powered by cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                data-testid={`card-feature-${index}`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white text-xl h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid={`heading-feature-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-600" data-testid={`text-feature-${index}`}>
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
