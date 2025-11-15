import { Button } from "../design-system/Button";
import { Wallet, CreditCard, ShieldCheck, Zap, TrendingUp, Clock } from "lucide-react";
import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import logoImage from "figma:asset/d1a0d1fc7e65023a5867cfe21cacf3f39a332fef.png";

interface OnboardingScreenProps {
  onComplete: () => void;
  onBack?: () => void;
}

export function OnboardingScreen({ onComplete, onBack }: OnboardingScreenProps) {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-white" />,
      title: "Instant approval",
      description: "Get approved in minutes",
      gradient: "from-[#8B7FE8] to-[#A895FF]",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      title: "Flexible payments",
      description: "Split into 3, 6 or 12 months",
      gradient: "from-[#6C63FF] to-[#8B7FE8]",
    },
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: "0% interest",
      description: "No hidden fees or charges",
      gradient: "from-[#A895FF] to-[#B8A5FF]",
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col relative overflow-hidden">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8F7FF] via-white to-[#F3F1FF]" />
      <div className="absolute top-[-200px] right-[-100px] w-[400px] h-[400px] bg-gradient-to-br from-[#8B7FE8]/30 via-[#A895FF]/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-[-100px] left-[-150px] w-[450px] h-[450px] bg-gradient-to-tr from-[#B8A5FF]/20 via-[#8B7FE8]/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/2 w-[300px] h-[300px] bg-gradient-to-br from-[#A895FF]/10 to-transparent rounded-full blur-3xl" />
      
      {/* Back Button */}
      {onBack && (
        <div className="absolute top-12 left-6 z-10">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-[#2D2947]/10 backdrop-blur-sm flex items-center justify-center text-[#2D2947] hover:bg-[#2D2947]/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8 relative z-10">
        {/* Top Section - Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center pt-8"
        >
          {/* Logo */}
          <div className="mb-8">
            <img src={logoImage} alt="Payloop" className="h-10 mx-auto" />
          </div>
          
          {/* Main Title */}
          <h1 className="text-[#2D2947] text-3xl mb-3">Buy now, pay later</h1>
          <p className="text-gray-600">
            Shop today, split payments with zero hassle
          </p>
        </motion.div>

        {/* Middle Section - Features */}
        <div className="space-y-3 py-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              className="relative"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-[#8B7FE8]/10 shadow-sm hover:shadow-md hover:border-[#8B7FE8]/30 transition-all">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  
                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-[#2D2947] mb-0.5">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section - CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="space-y-3 pb-4"
        >
          <Button 
            fullWidth 
            onClick={onComplete}
            className="bg-gradient-to-r from-[#8B7FE8] to-[#A895FF] hover:from-[#7A6ED7] hover:to-[#9784EE] text-white shadow-lg shadow-[#8B7FE8]/30"
          >
            Get Started
          </Button>
          <Button 
            fullWidth 
            variant="ghost"
            className="text-[#2D2947]/70 hover:text-[#2D2947] hover:bg-[#8B7FE8]/10"
          >
            I already have an account
          </Button>
          
          {/* Terms */}
          <p className="text-xs text-gray-500 text-center pt-2">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  );
}
