'use client';

import { useState } from 'react';
import { Camera, Globe, Sparkles, Upload, ChevronRight, CheckCircle, Info } from 'lucide-react';
import MenuScanner from './components/MenuScanner';
import MenuDisplay from './components/MenuDisplay';

export default function Home() {
  const [showScanner, setShowScanner] = useState(false);
  const [translatedMenu, setTranslatedMenu] = useState<any>(null);

  const handleScanComplete = (menuData: any) => {
    setTranslatedMenu(menuData);
    setShowScanner(false);
  };

  if (showScanner) {
    return <MenuScanner onComplete={handleScanComplete} onBack={() => setShowScanner(false)} />;
  }

  if (translatedMenu) {
    return <MenuDisplay menuData={translatedMenu} onBack={() => setTranslatedMenu(null)} />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Globe className="w-8 h-8 text-primary-500" />
            <span className="text-2xl font-bold text-gray-900">Menu<span className="text-primary-500">AI</span></span>
          </div>
          <button
            onClick={() => setShowScanner(true)}
            className="hidden sm:block bg-primary-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-600 transition-colors"
          >
            Try Demo
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Translation</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Understand Any Menu,
                <span className="text-primary-500"> Anywhere</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Snap a photo of any menu and instantly get translations, detailed explanations,
                ingredients, and allergen information powered by advanced AI.
              </p>

              <button
                onClick={() => setShowScanner(true)}
                className="group bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <span>Try a Demo</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">No signup required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">100+ languages</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-amber-400 rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 animate-float">
                <div className="aspect-square bg-gradient-to-br from-primary-100 to-amber-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Camera className="w-24 h-24 text-primary-500 mx-auto" />
                    <p className="text-gray-600 font-medium">Scan any menu in seconds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to understand any menu</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 space-y-4">
              <div className="bg-blue-500 w-12 h-12 rounded-xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Visual Translation</h3>
              <p className="text-gray-600">
                Simply snap a photo of any menu and get instant translations in your preferred language.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 space-y-4">
              <div className="bg-green-500 w-12 h-12 rounded-xl flex items-center justify-center">
                <Info className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Detailed Explanations</h3>
              <p className="text-gray-600">
                Learn about ingredients, preparation methods, cultural origins, and flavor profiles.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 space-y-4">
              <div className="bg-purple-500 w-12 h-12 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Allergy Information</h3>
              <p className="text-gray-600">
                Get detailed allergen warnings and dietary information for every dish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Three simple steps to menu mastery</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="bg-primary-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900">Upload or Scan</h3>
              <p className="text-gray-600">Take a photo of the menu or upload an existing image</p>
            </div>

            <div className="text-center space-y-4">
              <div className="bg-primary-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900">AI Processing</h3>
              <p className="text-gray-600">Our AI analyzes and translates the menu items</p>
            </div>

            <div className="text-center space-y-4">
              <div className="bg-primary-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900">Explore & Order</h3>
              <p className="text-gray-600">Browse translations and detailed information for each dish</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold">Ready to Break Down Language Barriers?</h2>
          <p className="text-xl text-gray-300">
            Start translating menus instantly with the power of AI
          </p>
          <button
            onClick={() => setShowScanner(true)}
            className="bg-primary-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:bg-primary-600 transition-all shadow-xl hover:shadow-2xl inline-flex items-center space-x-2"
          >
            <Upload className="w-5 h-5" />
            <span>Try Demo Now</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>&copy; 2025 MenuAI. Powered by advanced AI technology.</p>
        </div>
      </footer>
    </main>
  );
}
