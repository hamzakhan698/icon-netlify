import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 brand-gradient rounded-xl flex items-center justify-center">
              <Wand2 className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900" data-testid="header-title">IconCraft AI</h1>
              <p className="text-xs text-gray-500">Professional Icon Generator</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#generator" className="text-gray-700 hover:text-brand-indigo transition-colors" data-testid="link-generator">
              Generator
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-brand-indigo transition-colors" data-testid="link-gallery">
              Gallery
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-brand-indigo transition-colors" data-testid="link-pricing">
              Pricing
            </a>
            <Button className="brand-gradient text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200" data-testid="button-signin">
              Sign In
            </Button>
          </nav>
          <button className="md:hidden p-2 text-gray-500 hover:text-gray-700" data-testid="button-menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
