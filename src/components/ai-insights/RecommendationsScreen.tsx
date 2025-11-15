import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { 
  ArrowLeft,
  Calendar,
  ShoppingBag,
  Bell,
  TrendingDown,
  Target,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { motion } from "motion/react";

interface RecommendationsScreenProps {
  onBack: () => void;
  onApplyRecommendation?: (id: string) => void;
}

export function RecommendationsScreen({ 
  onBack,
  onApplyRecommendation 
}: RecommendationsScreenProps) {
  const recommendations = [
    {
      id: "1",
      icon: <Calendar className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#A895FF]",
      title: "Switch to a 6-month plan",
      description: "For your biggest purchase to reduce monthly pressure. Save ₼35/month.",
      impact: "High Impact",
      impactColor: "text-green-600 bg-green-50",
    },
    {
      id: "2",
      icon: <ShoppingBag className="w-5 h-5 text-white" />,
      gradient: "from-[#6C63FF] to-[#8B7FE8]",
      title: "Set a weekly limit for Zara",
      description: "Your Zara spending increased this week. A ₼100 weekly limit can help you stay on track.",
      impact: "Medium Impact",
      impactColor: "text-orange-600 bg-orange-50",
    },
    {
      id: "3",
      icon: <Bell className="w-5 h-5 text-white" />,
      gradient: "from-[#A895FF] to-[#B8A5FF]",
      title: "Enable payment reminders",
      description: "You can save ₼45 this month by avoiding late fees. Get notified 2 days before due dates.",
      impact: "High Impact",
      impactColor: "text-green-600 bg-green-50",
    },
    {
      id: "4",
      icon: <TrendingDown className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#6C63FF]",
      title: "Consolidate small purchases",
      description: "Combine 3 pending purchases into one to reduce processing fees by ₼12.",
      impact: "Low Impact",
      impactColor: "text-blue-600 bg-blue-50",
    },
    {
      id: "5",
      icon: <Target className="w-5 h-5 text-white" />,
      gradient: "from-[#A895FF] to-[#8B7FE8]",
      title: "Early payment discount available",
      description: "Pay off your ₼200 Electronics purchase early and save ₼8 in interest.",
      impact: "Medium Impact",
      impactColor: "text-orange-600 bg-orange-50",
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2D2947] to-[#3D3557] px-6 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-white text-2xl">AI Recommendations</h1>
        </div>
        <p className="text-gray-400 text-sm">
          Personalized suggestions to optimize your spending
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="outlined" className="bg-[#8B7FE8]/5 border-[#8B7FE8]/20">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-[#8B7FE8] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-[#2D2947]">
                  Based on your spending patterns, we found <span className="font-medium">{recommendations.length} opportunities</span> to save money and improve your finances.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Recommendations List */}
        <div className="space-y-3 pb-6">
          {recommendations.map((rec, index) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card variant="elevated" className="border border-gray-100">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${rec.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    {rec.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#2D2947] mb-1">{rec.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${rec.impactColor}`}>
                      {rec.impact}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">
                  {rec.description}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onApplyRecommendation?.(rec.id)}
                    className="flex-1"
                  >
                    Apply
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    Learn more
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card variant="outlined" className="bg-green-50/50 border-green-200">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <p className="text-sm text-gray-700">
                You've applied <span className="font-medium">2 recommendations</span> this month and saved ₼67!
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
