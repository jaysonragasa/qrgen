import React, { useRef } from 'react';
import { QRCustomization, DotType, CornerSquareType, CornerDotType } from '../types';
import { Upload, X } from 'lucide-react';

interface StylePanelProps {
  customization: QRCustomization;
  setCustomization: React.Dispatch<React.SetStateAction<QRCustomization>>;
}

const DOT_TYPES: { id: DotType; label: string }[] = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'dots', label: 'Dots' },
  { id: 'classy', label: 'Classy' },
  { id: 'square', label: 'Square' },
];

const CORNER_TYPES: { id: CornerSquareType; label: string }[] = [
  { id: 'extra-rounded', label: 'Smooth' },
  { id: 'square', label: 'Square' },
  { id: 'dot', label: 'Dot' },
];

const CORNER_DOT_TYPES: { id: CornerDotType; label: string }[] = [
  { id: 'square', label: 'Square' },
  { id: 'dot', label: 'Dot' },
];

export const StylePanel: React.FC<StylePanelProps> = ({ customization, setCustomization }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onChange = (field: keyof QRCustomization, value: any) => {
    setCustomization(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange('logoImage', event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Appearance</h2>
      
      <div className="space-y-6">
        
        {/* Colors */}
        <div className="space-y-3">
          <h3 className="font-semibold text-slate-700 text-sm">Colors</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between">
              <span className="font-medium text-sm text-slate-700">Pattern</span>
              <input
                type="color"
                className="w-8 h-8 p-0 border-0 rounded cursor-pointer bg-transparent"
                value={customization.dotsColor}
                onChange={(e) => onChange('dotsColor', e.target.value)}
              />
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between">
              <span className="font-medium text-sm text-slate-700">Background</span>
              <input
                type="color"
                className="w-8 h-8 p-0 border-0 rounded cursor-pointer bg-transparent"
                value={customization.backgroundColor}
                onChange={(e) => onChange('backgroundColor', e.target.value)}
              />
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between">
              <span className="font-medium text-sm text-slate-700">Corner Box</span>
              <input
                type="color"
                className="w-8 h-8 p-0 border-0 rounded cursor-pointer bg-transparent"
                value={customization.cornerSquaresColor}
                onChange={(e) => onChange('cornerSquaresColor', e.target.value)}
              />
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between">
              <span className="font-medium text-sm text-slate-700">Corner Dot</span>
              <input
                type="color"
                className="w-8 h-8 p-0 border-0 rounded cursor-pointer bg-transparent"
                value={customization.cornerDotColor}
                onChange={(e) => onChange('cornerDotColor', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Patterns */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <h3 className="font-semibold text-slate-700 text-sm">Patterns</h3>
          
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">Main Pattern</label>
            <div className="flex flex-wrap gap-2">
              {DOT_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => onChange('dotsType', type.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    customization.dotsType === type.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-2 mt-4 uppercase tracking-wide">Corner Box Style</label>
            <div className="flex flex-wrap gap-2">
              {CORNER_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => onChange('cornerSquaresType', type.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    customization.cornerSquaresType === type.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-2 mt-4 uppercase tracking-wide">Corner Dot Style</label>
            <div className="flex flex-wrap gap-2">
              {CORNER_DOT_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => onChange('cornerDotType', type.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    customization.cornerDotType === type.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Logo Section */}
        <div className="pt-4 border-t border-slate-100">
          <h3 className="font-semibold text-slate-700 text-sm mb-3">Center Branding</h3>
          
          {!customization.logoImage ? (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg p-6 transition-colors"
            >
              <Upload size={20} />
              <span className="font-medium text-sm">Upload custom logo</span>
              <span className="text-xs text-slate-400">PNG, JPG, SVG max 2MB</span>
            </button>
          ) : (
            <div className="relative w-full aspect-[3/1] bg-slate-50 rounded-lg flex items-center justify-center p-4 border border-slate-200">
              <img src={customization.logoImage} alt="Center Logo" className="h-full object-contain max-h-16" />
              <button
                onClick={() => onChange('logoImage', null)}
                className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm border border-slate-200"
              >
                <X size={14} />
              </button>
            </div>
          )}
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/svg+xml"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>

      </div>
    </div>
  );
};
