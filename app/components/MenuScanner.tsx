'use client';

import { useState, useRef } from 'react';
import { Upload, Camera, X, Loader2, ArrowLeft } from 'lucide-react';

interface MenuScannerProps {
  onComplete: (menuData: any) => void;
  onBack: () => void;
}

export default function MenuScanner({ onComplete, onBack }: MenuScannerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const simulateProcessing = () => {
    setIsProcessing(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI processing
    setTimeout(() => {
      const mockMenuData = {
        restaurant: "Le Bistro Français",
        items: [
          {
            id: 1,
            originalName: "Coq au Vin",
            translatedName: "Chicken in Wine",
            category: "Main Course",
            description: "A classic French dish featuring chicken braised with wine, mushrooms, and bacon. The chicken is slow-cooked until tender in a rich red wine sauce.",
            ingredients: ["Chicken", "Red wine", "Pearl onions", "Mushrooms", "Bacon", "Garlic", "Thyme"],
            origin: "Burgundy, France",
            preparationStyle: "Braised",
            allergens: ["None"],
            dietaryInfo: ["Gluten-free"],
            price: "$24",
            imageUrl: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80"
          },
          {
            id: 2,
            originalName: "Ratatouille",
            translatedName: "Provençal Vegetable Stew",
            category: "Main Course",
            description: "A traditional Provençal stewed vegetable dish featuring eggplant, zucchini, peppers, and tomatoes, seasoned with herbs de Provence.",
            ingredients: ["Eggplant", "Zucchini", "Bell peppers", "Tomatoes", "Onions", "Garlic", "Olive oil", "Basil"],
            origin: "Provence, France",
            preparationStyle: "Stewed",
            allergens: ["None"],
            dietaryInfo: ["Vegan", "Gluten-free"],
            price: "$18",
            imageUrl: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800&q=80"
          },
          {
            id: 3,
            originalName: "Bouillabaisse",
            translatedName: "Provençal Fish Stew",
            category: "Soup",
            description: "A traditional Provençal fish stew originating from Marseille. Made with various kinds of fish, shellfish, and vegetables in a saffron-flavored broth.",
            ingredients: ["White fish", "Mussels", "Shrimp", "Tomatoes", "Fennel", "Saffron", "Garlic", "Orange zest"],
            origin: "Marseille, France",
            preparationStyle: "Stewed",
            allergens: ["Shellfish", "Fish"],
            dietaryInfo: ["Pescatarian", "Gluten-free"],
            price: "$32",
            imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
          },
          {
            id: 4,
            originalName: "Crème Brûlée",
            translatedName: "Burnt Cream",
            category: "Dessert",
            description: "A rich custard base topped with a layer of hardened caramelized sugar. The contrast between the creamy custard and crispy caramel is the hallmark of this dessert.",
            ingredients: ["Heavy cream", "Egg yolks", "Sugar", "Vanilla bean"],
            origin: "France",
            preparationStyle: "Baked & Torched",
            allergens: ["Dairy", "Eggs"],
            dietaryInfo: ["Vegetarian", "Gluten-free"],
            price: "$12",
            imageUrl: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&q=80"
          },
          {
            id: 5,
            originalName: "Escargots de Bourgogne",
            translatedName: "Burgundy Snails",
            category: "Appetizer",
            description: "Land snails prepared with garlic, butter, and parsley. A classic French delicacy that's been enjoyed since Roman times.",
            ingredients: ["Snails", "Butter", "Garlic", "Parsley", "White wine"],
            origin: "Burgundy, France",
            preparationStyle: "Baked",
            allergens: ["Dairy", "Mollusks"],
            dietaryInfo: [],
            price: "$16",
            imageUrl: "https://images.unsplash.com/photo-1589030991300-d95c6726c8f5?w=800&q=80"
          },
          {
            id: 6,
            originalName: "Tarte Tatin",
            translatedName: "Upside-down Apple Tart",
            category: "Dessert",
            description: "A pastry in which the fruit is caramelized in butter and sugar before the tart is baked. Named after the Tatin sisters who created it.",
            ingredients: ["Apples", "Butter", "Sugar", "Puff pastry"],
            origin: "Loire Valley, France",
            preparationStyle: "Baked",
            allergens: ["Dairy", "Gluten"],
            dietaryInfo: ["Vegetarian"],
            price: "$14",
            imageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80"
          }
        ]
      };

      onComplete(mockMenuData);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Upload Your Menu
            </h2>
            <p className="text-lg text-gray-600">
              Take a photo or upload an image of any menu to get started
            </p>
          </div>

          {!previewUrl ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-4 border-dashed rounded-2xl p-12 transition-all ${
                isDragging
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 bg-gray-50 hover:border-primary-400'
              }`}
            >
              <div className="text-center space-y-6">
                <div className="flex justify-center space-x-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-primary-500" />
                  </div>
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-blue-500" />
                  </div>
                </div>

                <div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">
                    Drag and drop your menu photo here
                  </p>
                  <p className="text-gray-500">or</p>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-colors shadow-lg"
                >
                  Choose File
                </button>

                <p className="text-sm text-gray-500">
                  Supports: JPG, PNG, HEIC • Max size: 10MB
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={previewUrl}
                  alt="Menu preview"
                  className="w-full h-auto max-h-96 object-contain"
                />
                {!isProcessing && (
                  <button
                    onClick={() => {
                      setPreviewUrl(null);
                      setSelectedFile(null);
                    }}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-700" />
                  </button>
                )}
              </div>

              {isProcessing ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-3 text-primary-500">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="text-lg font-semibold">Processing your menu...</span>
                  </div>

                  <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-primary-500 h-full transition-all duration-300 rounded-full"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>

                  <div className="text-center space-y-2">
                    <p className="text-sm text-gray-600">
                      {uploadProgress < 40 && "Uploading image..."}
                      {uploadProgress >= 40 && uploadProgress < 70 && "Analyzing menu items..."}
                      {uploadProgress >= 70 && uploadProgress < 100 && "Translating and generating explanations..."}
                      {uploadProgress === 100 && "Almost done!"}
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={simulateProcessing}
                  className="w-full bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-colors shadow-lg"
                >
                  Process Menu
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2 flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Tips for best results:</span>
          </h3>
          <ul className="space-y-1 text-blue-800 text-sm">
            <li>• Ensure good lighting and clear focus</li>
            <li>• Capture the entire menu item or section</li>
            <li>• Avoid shadows and glare when possible</li>
            <li>• Hold the camera parallel to the menu</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
