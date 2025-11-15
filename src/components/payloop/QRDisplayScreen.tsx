import { motion } from "motion/react";
import { Store, Clock, ChevronLeft, QrCode } from "lucide-react";
import { useEffect, useState } from "react";

interface QRDisplayScreenProps {
  merchant: string;
  amount: number;
  onBack?: () => void;
  onQRClick?: () => void;
}

export function QRDisplayScreen({ merchant, amount, onBack, onQRClick }: QRDisplayScreenProps) {
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleQRClick = () => {
    if (onQRClick) {
      // Add 1 second delay before transitioning
      setTimeout(() => {
        onQRClick();
      }, 1000);
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        {onBack && (
          <button onClick={onBack}>
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <h1 className="flex-1 text-center">QR payment</h1>
        <div className="w-6" /> {/* Spacer */}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Info */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Store className="w-8 h-8 text-[#6C63FF]" />
          </div>
          <h3 className="mb-2">{merchant}</h3>
          <p className="text-4xl mb-1">₼{amount.toFixed(2)}</p>
          <p className="text-sm text-gray-600">Show this code to cashier</p>
        </div>

        {/* QR Code */}
        <button 
          onClick={handleQRClick}
          className="bg-white p-6 rounded-3xl shadow-2xl mb-6 cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <div className="w-64 h-64 mx-auto flex items-center justify-center bg-gray-100 rounded-2xl">
            <QrCode className="w-32 h-32 text-gray-400" />
          </div>
          
          {/* Code Number */}
          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500 mb-1">Payment code</p>
            <p className="text-xl tracking-wider">PAY-{Math.floor(Math.random() * 1000000)}</p>
          </div>
        </button>

        {/* Timer */}
        <div className="text-center text-sm text-gray-600">
          <Clock className="w-4 h-4 inline mr-1" />
          <span>Code expires in 5:00</span>
        </div>
      </div>
    </div>
  );
}