import { useState } from "react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { motion } from "motion/react";
import { CheckCircle, FileText, ChevronLeft } from "lucide-react";

interface LimitApprovalScreenProps {
  onNext: () => void;
  onBack?: () => void;
}

export function LimitApprovalScreen({ onNext, onBack }: LimitApprovalScreenProps) {
  const [contractAccepted, setContractAccepted] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleContinue = () => {
    if (!showOTP) {
      setShowOTP(true);
    } else {
      onNext();
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      if (value && index < 5) {
        document.getElementById(`approval-otp-${index + 1}`)?.focus();
      }
    }
  };

  return (
    <div className="h-full bg-gradient-to-b from-[#2D2947] to-[#1F1D35] flex flex-col relative overflow-hidden">
      {/* Back Button */}
      {onBack && (
        <div className="absolute top-12 left-6 z-10">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg"
        >
          <CheckCircle className="w-14 h-14 text-green-500" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white text-2xl mb-3"
        >
          Approved!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-white/80 mb-8"
        >
          Your credit application has been approved
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white/20 backdrop-blur rounded-3xl p-8 w-full max-w-xs"
        >
          <p className="text-white/60 text-sm mb-2">Your credit limit</p>
          <p className="text-white text-5xl mb-1">₼2,500</p>
          <p className="text-white/80 text-sm">Available for use</p>
        </motion.div>
      </div>

      {/* Bottom Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="px-6 pb-8"
      >
        <Button fullWidth variant="secondary" onClick={onNext}>
          Start Shopping
        </Button>
      </motion.div>
    </div>
  );
}