import { useState, useRef, useEffect } from "react";
import { Button } from "../design-system/Button";
import { ChevronLeft, Shield } from "lucide-react";

interface OTPVerificationScreenProps {
  onVerify: () => void;
  onBack: () => void;
  phoneNumber?: string;
}

export function OTPVerificationScreen({ 
  onVerify, 
  onBack,
  phoneNumber = "+994 XX XXX XX XX" 
}: OTPVerificationScreenProps) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Auto-focus first input
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, 6);
    const digits = pastedData.replace(/\D/g, "").split("");
    
    const newOtp = [...otp];
    digits.forEach((digit, i) => {
      if (i < 6) newOtp[i] = digit;
    });
    setOtp(newOtp);

    // Focus last filled input or next empty
    const lastIndex = Math.min(digits.length, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setResendTimer(60);
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every((digit) => digit !== "");

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center">Verify payment</h1>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-6 py-8 flex flex-col">
        <div className="flex-1">
          {/* Header Info */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#6C63FF]" />
            </div>
            <h2 className="mb-2">Enter verification code</h2>
            <p className="text-sm text-gray-600">
              We sent 6-digit code to your phone
            </p>
            <p className="text-sm text-[#6C63FF]">+994 XX XXX XX XX</p>
          </div>

          {/* OTP Inputs */}
          <div className="flex gap-2 justify-center mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                maxLength={1}
                className="w-12 h-14 text-center text-xl rounded-xl border-2 border-gray-200 focus:border-[#6C63FF] outline-none transition-colors"
              />
            ))}
          </div>

          <div className="space-y-4">
            {/* Resend */}
            <div className="text-center">
              {resendTimer > 0 ? (
                <p className="text-gray-500">
                  Resend code ({resendTimer}s)
                </p>
              ) : (
                <button
                  onClick={handleResend}
                  className="text-[#6C63FF]"
                >
                  Resend code
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <Button
            fullWidth
            onClick={onVerify}
            disabled={!isComplete}
          >
            Verify
          </Button>
        </div>
      </div>
    </div>
  );
}