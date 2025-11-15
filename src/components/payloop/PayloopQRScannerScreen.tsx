import { useState } from "react";
import { X, Flashlight, ChevronLeft } from "lucide-react";
import { motion } from "motion/react";

interface PayloopQRScannerScreenProps {
  onScanned: () => void;
  onClose: () => void;
  onBack: () => void;
}

export function PayloopQRScannerScreen({ onScanned, onClose, onBack }: PayloopQRScannerScreenProps) {
  const [flashOn, setFlashOn] = useState(false);

  // Simulate scan after 2 seconds
  const handleSimulateScan = () => {
    setTimeout(onScanned, 2000);
  };

  return (
    <div className="h-full bg-black flex flex-col">
      {/* Camera Overlay */}
      <div className="relative w-full h-full">
        {/* Simulated camera view */}
        <div className="absolute inset-0 bg-gray-900">
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-white text-center px-6">
              📷 Camera view
              <br />
              <span className="text-sm text-gray-400">
                (In real app, this will be live camera)
              </span>
            </p>
          </div>
        </div>

        {/* Scan Frame */}
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="relative"
          >
            <div className="w-64 h-64 border-4 border-white rounded-3xl relative">
              {/* Corner decorations */}
              <div className="absolute -top-1 -left-1 w-12 h-12 border-t-8 border-l-8 border-[#6C63FF] rounded-tl-2xl" />
              <div className="absolute -top-1 -right-1 w-12 h-12 border-t-8 border-r-8 border-[#6C63FF] rounded-tr-2xl" />
              <div className="absolute -bottom-1 -left-1 w-12 h-12 border-b-8 border-l-8 border-[#6C63FF] rounded-bl-2xl" />
              <div className="absolute -bottom-1 -right-1 w-12 h-12 border-b-8 border-r-8 border-[#6C63FF] rounded-br-2xl" />
              
              {/* Scanning line */}
              <motion.div
                animate={{ y: [0, 252, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute top-0 left-0 right-0 h-1 bg-[#6C63FF] shadow-lg shadow-[#6C63FF]/50"
              />
            </div>
          </motion.div>
        </div>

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

        {/* Instruction */}
        <div className="absolute top-20 left-0 right-0 px-6">
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 text-center shadow-lg">
            <p className="text-gray-900 mb-1">Position QR code in frame</p>
            <p className="text-sm text-gray-600">Scan customer's payment QR code</p>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-6 bg-gradient-to-t from-black/80 to-transparent">
          {/* Test button */}
          <button
            onClick={handleSimulateScan}
            className="w-full bg-[#6C63FF] text-white py-4 rounded-xl hover:bg-[#5952CC] transition-colors"
          >
            Test: Simulate scan
          </button>
        </div>
      </div>
    </div>
  );
}