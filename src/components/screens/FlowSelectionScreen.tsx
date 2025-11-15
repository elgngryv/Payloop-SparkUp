import { ShoppingBag, CreditCard, Sparkles } from "lucide-react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import logoImage from "figma:asset/d1a0d1fc7e65023a5867cfe21cacf3f39a332fef.png";

interface FlowSelectionScreenProps {
  onSelectPayloop: () => void;
  onSelectBNPL: () => void;
  onSelectAIInsights?: () => void;
}

export function FlowSelectionScreen({ onSelectPayloop, onSelectBNPL, onSelectAIInsights }: FlowSelectionScreenProps) {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 opacity-60" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#8B7FE8]/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#A895FF]/20 to-transparent rounded-full blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10 w-full">
        {/* Logo/Title */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <img src={logoImage} alt="Payloop" className="h-14 mx-auto" />
          </div>
          <p className="text-gray-600 text-lg">Buy now, pay later</p>
        </div>

        {/* Flow Selection Cards */}
        <div className="w-full space-y-4 max-w-md mx-auto">
          {/* Payloop In-Store Flow */}
          <Card 
            variant="elevated" 
            className="bg-white border border-gray-100 shadow-lg cursor-pointer hover:shadow-xl hover:border-[#8B7FE8]/30 transition-all"
            onClick={onSelectPayloop}
          >
            <div className="flex items-center gap-4 p-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">In-store shopping</h3>
                <p className="text-sm text-gray-600">
                  Pay with QR code
                </p>
              </div>
            </div>
          </Card>

          {/* BNPL Full App Flow */}
          <Card 
            variant="elevated"
            className="bg-white border border-gray-100 shadow-lg cursor-pointer hover:shadow-xl hover:border-[#8B7FE8]/30 transition-all"
            onClick={onSelectBNPL}
          >
            <div className="flex items-center gap-4 p-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Full app</h3>
                <p className="text-sm text-gray-600">
                  Onboarding and credit approval
                </p>
              </div>
            </div>
          </Card>

          {/* AI Insights Flow */}
          {onSelectAIInsights && (
            <Card 
              variant="elevated"
              className="bg-white border border-gray-100 shadow-lg cursor-pointer hover:shadow-xl hover:border-[#8B7FE8]/30 transition-all"
              onClick={onSelectAIInsights}
            >
              <div className="flex items-center gap-4 p-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">AI Insights</h3>
                  <p className="text-sm text-gray-600">
                    Get personalized recommendations
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Info Text */}
        <p className="text-gray-500 text-xs text-center mt-16 max-w-xs mx-auto">
          Select a flow to continue
        </p>
      </div>
    </div>
  );
}