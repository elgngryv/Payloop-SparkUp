import { useState } from "react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { 
  ArrowLeft,
  Lightbulb,
  DollarSign,
  TrendingDown,
  Calendar,
  Zap,
  Target,
  Settings
} from "lucide-react";
import { motion } from "motion/react";

interface SavingsTipsScreenProps {
  onBack: () => void;
}

export function SavingsTipsScreen({ onBack }: SavingsTipsScreenProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const basicTips = [
    {
      id: "1",
      icon: <DollarSign className="w-5 h-5 text-white" />,
      gradient: "from-green-500 to-green-600",
      title: "Early payment bonus",
      description: "You could save ₼20 by paying this installment early. Your ₼200 Electronics purchase is eligible.",
      savings: "₼20",
      difficulty: "Easy",
      tag: "Recommended",
    },
    {
      id: "2",
      icon: <TrendingDown className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#A895FF]",
      title: "Group small purchases",
      description: "Consider grouping small purchases to avoid multiple processing fees. Combine 3 pending items and save.",
      savings: "₼12",
      difficulty: "Easy",
      tag: "Quick Win",
    },
    {
      id: "3",
      icon: <Calendar className="w-5 h-5 text-white" />,
      gradient: "from-blue-500 to-blue-600",
      title: "Extend payment plan",
      description: "Switch your largest purchase to a 6-month plan. Lower monthly payments and better cash flow.",
      savings: "₼35/mo",
      difficulty: "Medium",
      tag: "High Impact",
    },
  ];

  const advancedTips = [
    {
      id: "4",
      icon: <Target className="w-5 h-5 text-white" />,
      gradient: "from-purple-500 to-purple-600",
      title: "Optimize payment dates",
      description: "Align all your payment dates to your salary day. Avoid overdraft fees and improve cash flow management.",
      savings: "₼45/mo",
      difficulty: "Medium",
      tag: "Advanced",
    },
    {
      id: "5",
      icon: <Zap className="w-5 h-5 text-white" />,
      gradient: "from-orange-500 to-orange-600",
      title: "Loyalty program bonus",
      description: "You're close to premium tier at Zara. 2 more purchases unlock 5% cashback on all future installments.",
      savings: "5% back",
      difficulty: "Easy",
      tag: "Opportunity",
    },
    {
      id: "6",
      icon: <TrendingDown className="w-5 h-5 text-white" />,
      gradient: "from-teal-500 to-teal-600",
      title: "Bulk purchase discount",
      description: "Combine purchases from the same merchant. Many offer 2% discount for orders over ₼500.",
      savings: "2-5%",
      difficulty: "Medium",
      tag: "Advanced",
    },
  ];

  const displayTips = showAdvanced ? [...basicTips, ...advancedTips] : basicTips;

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
          <div className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-yellow-400" />
            <h1 className="text-white text-2xl">Savings Tips</h1>
          </div>
        </div>
        <p className="text-gray-400 text-sm">
          Personalized tips to help you save money
        </p>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-green-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600 mb-1">Total Potential Savings</p>
            <p className="text-2xl text-green-600">₼132</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-600 mb-1">This Month</p>
            <p className="text-lg text-[#2D2947]">{displayTips.length} tips</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-4 pb-6">
          {displayTips.map((tip, index) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card variant="elevated" className="border border-gray-100">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${tip.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    {tip.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-[#2D2947]">{tip.title}</h3>
                      <span className="px-2 py-1 rounded-full text-xs bg-green-50 text-green-600 whitespace-nowrap">
                        Save {tip.savings}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 rounded-full text-xs bg-[#8B7FE8]/10 text-[#8B7FE8]">
                        {tip.tag}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        tip.difficulty === "Easy" 
                          ? "bg-blue-50 text-blue-600"
                          : "bg-orange-50 text-orange-600"
                      }`}>
                        {tip.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">
                  {tip.description}
                </p>

                {/* Action */}
                <Button variant="outline" size="sm" fullWidth>
                  Learn How
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 border-t border-gray-200 space-y-3">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-[#2D2947]"
        >
          <Settings className="w-4 h-4" />
          <span className="text-sm">
            {showAdvanced ? "Show fewer tips" : "Show more advanced tips"}
          </span>
        </button>

        <Card variant="outlined" className="bg-blue-50/50 border-blue-200">
          <p className="text-xs text-center text-gray-700">
            Tips are updated weekly based on your spending patterns
          </p>
        </Card>
      </div>
    </div>
  );
}
