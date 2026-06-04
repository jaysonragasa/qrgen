import React, { useState, useMemo } from 'react';
import { QRData, QRCustomization } from './types';
import { buildQRString } from './qrHelpers';
import { InputPanel } from './components/InputPanel';
import { StylePanel } from './components/StylePanel';
import { QRPreview } from './components/QRPreview';
import { QrCode, Leaf } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<QRData>({
    type: 'url',
    url: 'https://www.google.com'
  });

  const [customization, setCustomization] = useState<QRCustomization>({
    dotsColor: '#0F172A', // slate-900
    dotsType: 'square',
    backgroundColor: '#FFFFFF',
    cornerSquaresColor: '#0F172A', // slate-900
    cornerSquaresType: 'square',
    cornerDotColor: '#0F172A',
    cornerDotType: 'square',
    logoImage: null
  });

  const qrString = useMemo(() => buildQRString(data), [data]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Header */}
      <header className="w-full px-6 py-5 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 text-white p-2 rounded-lg shadow-sm">
            <QrCode size={24} strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              QR Gen Free
            </h1>
            <p className="text-sm font-medium text-slate-500">
              No sign-up required. No expiration. Forever Free
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Forms */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <InputPanel data={data} setData={setData} />
            <StylePanel customization={customization} setCustomization={setCustomization} />
          </div>

          {/* Right Column: Sticky Preview */}
          <div className="lg:col-span-4 max-lg:order-first">
            <div className="sticky top-24">
              <QRPreview dataString={qrString} customization={customization} />
            </div>
          </div>
          
        </div>
      </main>

    </div>
  );
}
