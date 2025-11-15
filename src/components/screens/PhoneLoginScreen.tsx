import { useState } from "react";
import { Button } from "../design-system/Button";
import { Input } from "../design-system/Input";
import { AppBar } from "../design-system/AppBar";
import { Phone, QrCode } from "lucide-react";

interface PhoneLoginScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export function PhoneLoginScreen({ onNext, onBack }: PhoneLoginScreenProps) {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    // Add 1 second delay before transitioning to OTP screen
    setTimeout(() => {
      onNext();
    }, 1000);
  };

  const handleQRClick = () => {
    // Navigate to OTP screen when QR is clicked
    onNext();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <AppBar onBack={onBack} title="Sign In" />
      
      <div className="flex-1 px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl mb-2">Your phone number</h1>
          <p className="text-gray-600">
            We'll send you a verification code via SMS
          </p>
        </div>

        <Input
          label="Mobile number"
          type="tel"
          placeholder="+994 XX XXX XX XX"
          value={phone}
          onChange={setPhone}
          icon={<Phone className="w-5 h-5" />}
          maxLength={13}
        />

        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <p className="text-sm text-gray-700">
            💡 Your number will only be used to verify your account
          </p>
        </div>

        {/* QR Code Alternative Login */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">Or sign in with</p>
          <button
            onClick={handleQRClick}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F5F5FF] hover:bg-[#E8E8FF] text-[#6C63FF] rounded-xl transition-colors"
          >
            <QrCode className="w-5 h-5" />
            <span>QR Code</span>
          </button>
        </div>
      </div>

      <div className="px-6 pb-8">
        <Button fullWidth onClick={handleContinue} disabled={phone.length < 10}>
          Continue
        </Button>
      </div>
    </div>
  );
}