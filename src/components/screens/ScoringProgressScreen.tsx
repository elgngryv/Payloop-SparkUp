import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";

interface ScoringProgressScreenProps {
  onComplete: () => void;
}

export function ScoringProgressScreen({ onComplete }: ScoringProgressScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: "Verifying information", duration: 2000 },
    { label: "Analyzing credit history", duration: 2000 },
    { label: "Calculating your limit", duration: 1500 },
    { label: "Completed", duration: 500 },
  ];

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
        if (currentStep === steps.length - 1) {
          setTimeout(onComplete, 1000);
        }
      }, steps[currentStep].duration);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-[#F5F5FF] to-white px-6">
      <div className="w-full max-w-sm">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-[#6C63FF] rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <Loader2 className="w-12 h-12 text-white animate-spin" />
        </motion.div>

        <h1 className="text-2xl text-center mb-2">Calculating your limit</h1>
        <p className="text-gray-600 text-center mb-8">
          This may take a few minutes
        </p>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-[#6C63FF] rounded-full"
          />
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.5 }}
              className="flex items-center gap-3"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  index < currentStep
                    ? "bg-green-100"
                    : index === currentStep
                    ? "bg-[#F5F5FF]"
                    : "bg-gray-100"
                }`}
              >
                {index < currentStep ? (
                  <Check className="w-5 h-5 text-green-600" />
                ) : index === currentStep ? (
                  <Loader2 className="w-5 h-5 text-[#6C63FF] animate-spin" />
                ) : (
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                )}
              </div>
              <span
                className={`text-sm ${
                  index <= currentStep ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}