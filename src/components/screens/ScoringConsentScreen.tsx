import { useState } from "react";
import { Button } from "../design-system/Button";
import { AppBar } from "../design-system/AppBar";
import { Card } from "../design-system/Card";
import { FileText, Shield, Clock } from "lucide-react";

interface ScoringConsentScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export function ScoringConsentScreen({ onNext, onBack }: ScoringConsentScreenProps) {
  const [consent, setConsent] = useState(false);

  const features = [
    {
      icon: <Clock className="w-6 h-6 text-[#6C63FF]" />,
      text: "Results in 2-3 minutes",
    },
    {
      icon: <Shield className="w-6 h-6 text-[#6C63FF]" />,
      text: "Your data is completely secure",
    },
    {
      icon: <FileText className="w-6 h-6 text-[#6C63FF]" />,
      text: "Does not affect your credit history",
    },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <AppBar onBack={onBack} title="Credit Check" />
      
      <div className="flex-1 px-6 py-8 overflow-auto">
        <div className="mb-6">
          <h1 className="text-2xl mb-2">Learn your limit</h1>
          <p className="text-gray-600">
            We'll perform a quick check to determine your credit limit
          </p>
        </div>

        <Card variant="elevated" className="mb-6">
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F5F5FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  {feature.icon}
                </div>
                <p className="text-sm">{feature.text}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="outlined" className="mb-6">
          <h3 className="mb-3">What will be checked?</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#6C63FF] mt-0.5">•</span>
              <span>Identity document information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6C63FF] mt-0.5">•</span>
              <span>Credit Bureau information</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#6C63FF] mt-0.5">•</span>
              <span>Income source (if applicable)</span>
            </li>
          </ul>
        </Card>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-[#6C63FF] focus:ring-[#6C63FF]"
          />
          <span className="text-sm text-gray-700">
            I agree to the <a href="#" className="text-[#6C63FF]">User agreement</a> and{" "}
            <a href="#" className="text-[#6C63FF]">Privacy policy</a>. 
            I authorize the verification of my information.
          </span>
        </label>
      </div>

      <div className="px-6 pb-8">
        <Button fullWidth onClick={onNext} disabled={!consent}>
          Start check
        </Button>
      </div>
    </div>
  );
}