import { useState } from "react";
import { Button } from "../design-system/Button";
import { X, Flashlight, Image as ImageIcon, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

interface QRScannerScreenProps {
  onScanned: (data: { merchant: string; amount: number }) => void;
  onClose: () => void;
  onBack: () => void;
}

export function QRScannerScreen({ onScanned, onClose, onBack }: QRScannerScreenProps) {
  const [flashOn, setFlashOn] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [manualCode, setManualCode] = useState("");

  // Simulate QR scan after 2 seconds
  const handleSimulateScan = () => {
    setTimeout(() => {
      onScanned({ merchant: "Bravo Market", amount: 125.50 });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="px-6 pt-4 pb-3 flex items-center">
          <button onClick={onBack} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="flex-1 text-center text-white">Scan QR Code</h1>
          <div className="w-6" />
        </div>
      </div>

      {/* Camera Overlay */}
      <div className="relative w-full h-full">
        {/* Simulated camera view */}
        <div className="absolute inset-0 bg-gray-900">
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-white text-center px-6">
              📷 Kamera görüntüsü
              <br />
              <span className="text-sm text-gray-400">
                (Real tətbiqdə burası kamera olacaq)
              </span>
            </p>
          </div>
        </div>

        {/* Scan Frame */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="relative"
          >
            <div className="w-64 h-64 border-4 border-white rounded-3xl relative">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#6C63FF] rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#6C63FF] rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#6C63FF] rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#6C63FF] rounded-br-xl" />
            </div>
          </motion.div>
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center backdrop-blur"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={() => setFlashOn(!flashOn)}
            className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur ${
              flashOn ? "bg-yellow-500" : "bg-black/50"
            }`}
          >
            <Flashlight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Instructions */}
        <div className="absolute top-20 left-0 right-0 px-6">
          <div className="bg-black/70 backdrop-blur rounded-2xl p-4 text-center">
            <p className="text-white">
              QR kodu çərçivəyə yerləşdirin
            </p>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-white text-center mb-4">
            Position the QR code within the frame
          </p>
          {/* Test button */}
          <button
            onClick={handleSimulateScan}
            className="w-full bg-[#6C63FF] text-white py-4 rounded-xl"
          >
            Test: Simulate scan
          </button>
        </div>
      </div>
    </div>
  );
}

function Hash(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 9H20M4 15H20M10 3L8 21M16 3L14 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ChevronLeft(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}