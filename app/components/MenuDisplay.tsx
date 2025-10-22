'use client';

import { useState } from 'react';
import { ArrowLeft, Info, AlertCircle, MapPin, ChefHat, X } from 'lucide-react';

interface MenuItem {
  id: number;
  originalName: string;
  translatedName: string;
  category: string;
  description: string;
  ingredients: string[];
  origin: string;
  preparationStyle: string;
  allergens: string[];
  dietaryInfo: string[];
  price: string;
  imageUrl: string;
}

interface MenuData {
  restaurant: string;
  items: MenuItem[];
}

interface MenuDisplayProps {
  menuData: MenuData;
  onBack: () => void;
}

export default function MenuDisplay({ menuData, onBack }: MenuDisplayProps) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const categories = Array.from(new Set(menuData.items.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Scan Another Menu</span>
          </button>

          <div className="bg-white rounded-2xl px-6 py-3 shadow-md">
            <h1 className="text-2xl font-bold text-gray-900">{menuData.restaurant}</h1>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-amber-500 rounded-3xl p-8 mb-8 text-white shadow-xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-3">Menu Translated Successfully!</h2>
            <p className="text-lg opacity-90">
              Tap on any dish to learn more about ingredients, preparation methods, and dietary information.
            </p>
          </div>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <ChefHat className="w-6 h-6 text-primary-500" />
              <span>{category}</span>
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.items
                .filter(item => item.category === category)
                .map((item) => (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    onClick={() => setSelectedItem(item)}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-1"
                  >
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img
                        src={item.imageUrl}
                        alt={item.translatedName}
                        className="w-full h-full object-cover transition-transform duration-300"
                        style={{
                          transform: hoveredItem === item.id ? 'scale(1.1)' : 'scale(1)'
                        }}
                      />
                      <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg">
                        <Info className="w-5 h-5 text-primary-500" />
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">{item.originalName}</p>
                        <h4 className="text-xl font-bold text-gray-900">{item.translatedName}</h4>
                      </div>

                      <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-2xl font-bold text-primary-500">{item.price}</span>
                        <button className="text-sm text-primary-500 font-semibold hover:text-primary-600 flex items-center space-x-1">
                          <span>View Details</span>
                          <Info className="w-4 h-4" />
                        </button>
                      </div>

                      {item.allergens.length > 0 && item.allergens[0] !== "None" && (
                        <div className="flex items-center space-x-2 text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg">
                          <AlertCircle className="w-4 h-4" />
                          <span>Contains allergens</span>
                        </div>
                      )}

                      {item.dietaryInfo.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.dietaryInfo.map((info, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium"
                            >
                              {info}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full my-8 shadow-2xl">
            <div className="relative h-64 sm:h-96 overflow-hidden rounded-t-3xl bg-gray-200">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.translatedName}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            <div className="p-8 sm:p-12 space-y-6">
              <div>
                <p className="text-gray-500 mb-2">{selectedItem.originalName}</p>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">
                  {selectedItem.translatedName}
                </h3>
                <p className="text-3xl font-bold text-primary-500">{selectedItem.price}</p>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                {selectedItem.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary-500" />
                    <span>Origin</span>
                  </h4>
                  <p className="text-gray-600">{selectedItem.origin}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                    <ChefHat className="w-5 h-5 text-primary-500" />
                    <span>Preparation</span>
                  </h4>
                  <p className="text-gray-600">{selectedItem.preparationStyle}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ingredients.map((ingredient, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {selectedItem.allergens.length > 0 && selectedItem.allergens[0] !== "None" && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 space-y-2">
                  <h4 className="font-semibold text-red-900 flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5" />
                    <span>Allergen Information</span>
                  </h4>
                  <p className="text-red-800">
                    This dish contains: <span className="font-semibold">{selectedItem.allergens.join(', ')}</span>
                  </p>
                </div>
              )}

              {selectedItem.dietaryInfo.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Dietary Information</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.dietaryInfo.map((info, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold"
                      >
                        {info}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => setSelectedItem(null)}
                className="w-full bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-colors shadow-lg mt-6"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
