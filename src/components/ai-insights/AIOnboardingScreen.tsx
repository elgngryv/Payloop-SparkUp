import { Button } from "../design-system/Button";
import { Sparkles, TrendingUp, Bell, Target, Lightbulb } from "lucide-react";
import { motion } from "motion/react";
import logoImage from "figma:asset/d1a0d1fc7e65023a5867cfe21cacf3f39a332fef.png";

interface AIOnboardingScreenProps {
  onComplete: () => void;
  onSkip?: () => void;
}

export function AIOnboardingScreen({ onComplete, onSkip }: AIOnboardingScreenProps) {
  const features = [
    {
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#A895FF]",
      title: "Smart predictions",
      description: "Forecast your spending and stay within budget",
    },
    {
      icon: <Bell className="w-5 h-5 text-white" />,
      gradient: "from-[#6C63FF] to-[#8B7FE8]",
      title: "Proactive alerts",
      description: "Get notified before you overspend or miss payments",
    },
    {
      icon: <Target className="w-5 h-5 text-white" />,
      gradient: "from-[#A895FF] to-[#B8A5FF]",
      title: "Personalized budgets",
      description: "AI-powered budget recommendations based on your habits",
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#6C63FF]",
      title: "Money-saving tips",
      description: "Discover ways to save on every purchase",
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8F7FF] via-white to-[#F3F1FF]" />
      <div className="absolute top-[-150px] right-[-100px] w-[350px] h-[350px] bg-gradient-to-br from-[#8B7FE8]/30 via-[#A895FF]/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-gradient-to-tr from-[#B8A5FF]/20 via-[#8B7FE8]/15 to-transparent rounded-full blur-3xl" />

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between px-6 py-12 relative z-10">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Logo */}
          <div className="mb-6">
            <img src={logoImage} alt="Payloop" className="h-8 mx-auto" />
          </div>

          {/* Illustration */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6"
          >
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-3xl flex items-center justify-center shadow-lg shadow-[#8B7FE8]/30">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="text-[#2D2947] text-2xl mb-3">
            Meet your AI Financial Assistant
          </h1>
          <p className="text-gray-600 max-w-xs mx-auto">
            Let me help you manage your finances smarter with personalized insights and recommendations
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-3"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-[#8B7FE8]/10 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  {feature.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-[#2D2947] mb-0.5">{feature.title}</h3>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="space-y-3"
        >
          <Button 
            variant="primary" 
            fullWidth
            onClick={onComplete}
            className="bg-gradient-to-r from-[#8B7FE8] to-[#A895FF] hover:from-[#7A6ED7] hover:to-[#9784EE] text-white shadow-lg shadow-[#8B7FE8]/30"
          >
            Enable AI Insights
          </Button>
          {onSkip && (
            <Button 
              variant="ghost" 
              fullWidth
              onClick={onSkip}
              className="text-[#2D2947]/70 hover:text-[#2D2947] hover:bg-[#8B7FE8]/10"
            >
              Maybe later
            </Button>
          )}

          {/* Privacy note */}
          <p className="text-xs text-gray-500 text-center pt-2">
            Your data is encrypted and private. AI analysis happens securely.
          </p>
        </motion.div>
      </div>
    </div>
  );
}