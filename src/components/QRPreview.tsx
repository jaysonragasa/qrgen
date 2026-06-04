import React, { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { QRCustomization, DotType, CornerSquareType } from '../types';
import { Download } from 'lucide-react';

interface QRPreviewProps {
  dataString: string;
  customization: QRCustomization;
}

export const QRPreview: React.FC<QRPreviewProps> = ({ dataString, customization }) => {
  const ref = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const getCornerDotType = (cornerType: CornerSquareType) => {
        if (cornerType === 'square') return 'square';
        if (cornerType === 'extra-rounded') return 'dot';
        return 'dot';
      };

      qrCode.current = new QRCodeStyling({
        width: 320,
        height: 320,
        type: "svg",
        data: dataString || "https://example.com",
        image: customization.logoImage || undefined,
        dotsOptions: {
          color: customization.dotsColor,
          type: customization.dotsType
        },
        backgroundOptions: {
          color: customization.backgroundColor,
          round: 0, // removed rounding for cleaner professional look
        },
        cornersSquareOptions: {
          color: customization.cornerSquaresColor,
          type: customization.cornerSquaresType
        },
        cornersDotOptions: {
          color: customization.cornerSquaresColor,
          type: getCornerDotType(customization.cornerSquaresType)
        },
        imageOptions: {
          crossOrigin: "anonymous",
          margin: 10
        }
      });

      if (ref.current) {
        // Clear previous children just in case
        ref.current.innerHTML = '';
        qrCode.current.append(ref.current);
      }
    }
  }, []);

  useEffect(() => {
    if (!qrCode.current) return;
    
    const getCornerDotType = (cornerType: CornerSquareType) => {
      if (cornerType === 'square') return 'square';
      if (cornerType === 'extra-rounded') return 'dot';
      return 'dot';
    };

    qrCode.current.update({
      data: dataString || "https://example.com",
      image: customization.logoImage || undefined,
      dotsOptions: {
        color: customization.dotsColor,
        type: customization.dotsType
      },
      backgroundOptions: {
        color: customization.backgroundColor,
      },
      cornersSquareOptions: {
        color: customization.cornerSquaresColor,
        type: customization.cornerSquaresType
      },
      cornersDotOptions: {
        color: customization.cornerSquaresColor,
        type: getCornerDotType(customization.cornerSquaresType)
      },
    });
  }, [dataString, customization]);

  const onDownloadClick = () => {
    if (!qrCode.current) return;
    qrCode.current.download({
      extension: "png",
      name: "qr-code"
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm w-full max-w-sm flex items-center justify-center mx-auto">
        <div ref={ref} className="overflow-hidden bg-white aspect-square w-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full" />
      </div>
      
      <button 
        onClick={onDownloadClick}
        className="mt-6 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium text-sm w-full max-w-sm transition-colors shadow-sm"
      >
        <Download size={18} />
        Download HQ Image
      </button>
    </div>
  );
};
