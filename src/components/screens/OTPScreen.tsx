import { useState } from "react";
import { Button } from "../design-system/Button";
import { AppBar } from "../design-system/AppBar";

interface OTPScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export function OTPScreen({ onNext, onBack }: OTPScreenProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(60);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Auto focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleResend = () => {
    // Logic to resend OTP
    setResendTimer(60);
  };

  const onVerify = () => {
    // Logic to verify OTP
    if (otp.join("").length === 6) {
      onNext();
    }
  };

  const isComplete = otp.join("").length === 6;

  return (
    <div className="flex flex-col h-full bg-white">
      <AppBar onBack={onBack} title="Verification Code" />
      
      <div className="flex-1 px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl mb-2">Enter SMS code</h1>
          <p className="text-gray-600">
            Enter the code sent to +994 XX XXX XX XX
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              className="w-12 h-14 text-center text-xl rounded-xl border-2 border-gray-200 focus:border-[#6C63FF] outline-none transition-colors"
              maxLength={1}
            />
          ))}
        </div>

        {/* Resend */}
        <div className="text-center">
          {resendTimer > 0 ? (
            <p className="text-gray-500">Resend code ({resendTimer}s)</p>
          ) : (
            <button onClick={handleResend} className="text-[#6C63FF]">
              Resend code
            </button>
          )}
        </div>
      </div>

      <div className="px-6 pb-8">
        <Button fullWidth onClick={onVerify} disabled={!isComplete}>
          Verify
        </Button>
      </div>
    </div>
  );
}