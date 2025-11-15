import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { 
  TrendingUp, 
  Calendar, 
  ShoppingBag, 
  Sparkles,
  ChevronRight,
  ArrowUp
} from "lucide-react";
import { motion } from "motion/react";

interface AIInsightsHomeScreenProps {
  onViewRecommendations: () => void;
  onViewAlerts: () => void;
  onViewForecast: () => void;
  onBack?: () => void;
}

export function AIInsightsHomeScreen({ 
  onViewRecommendations,
  onViewAlerts,
  onViewForecast,
  onBack 
}: AIInsightsHomeScreenProps) {
  return (
    <div className="h-full bg-gradient-to-b from-[#F8F7FF] to-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2D2947] to-[#3D3557] px-6 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-[#A895FF]" />
            <h1 className="text-white text-2xl">AI Insights</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Your personalized spending intelligence
          </p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3"
        >
          <Card variant="elevated" className="p-4">
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">This Month</p>
                <p className="text-xl text-[#2D2947]">₼850</p>
              </div>
            </div>
          </Card>

          <Card variant="elevated" className="p-4">
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6C63FF] to-[#8B7FE8] rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Upcoming</p>
                <p className="text-xl text-[#2D2947]">₼245</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* AI Insight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="elevated" className="overflow-hidden border border-[#8B7FE8]/20">
            <div className="bg-gradient-to-br from-[#8B7FE8]/10 to-[#A895FF]/5 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#8B7FE8]" />
                  </div>
                  <span className="text-xs bg-white/80 px-2 py-1 rounded-full text-[#8B7FE8]">
                    AI Analysis
                  </span>
                </div>
                <div className="flex items-center gap-1 text-red-500">
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-xs">12%</span>
                </div>
              </div>

              <h3 className="text-[#2D2947] mb-2">
                Your spending is 12% higher than last month
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                You spent ₼92 more this month. Most increase came from Clothing category.
              </p>

              {/* Mini Trend Line */}
              <div className="bg-white/60 rounded-lg p-3 mb-4">
                <div className="flex items-end justify-between h-16 gap-1">
                  {[40, 45, 42, 48, 52, 50, 56].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-gradient-to-t from-[#8B7FE8] to-[#A895FF] rounded-t"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>Week 1</span>
                  <span>Week 4</span>
                </div>
              </div>

              <Button 
                variant="primary" 
                fullWidth 
                onClick={onViewRecommendations}
              >
                View Recommendations
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Top Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-[#2D2947] mb-3">Top Categories</h3>
          <div className="space-y-2">
            {[
              { name: "Clothing", amount: "₼385", percent: 45, color: "#8B7FE8" },
              { name: "Electronics", amount: "₼280", percent: 33, color: "#6C63FF" },
              { name: "Food & Dining", amount: "₼185", percent: 22, color: "#A895FF" },
            ].map((category, index) => (
              <Card key={index} variant="outlined">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#8B7FE8]" />
                    <span className="text-[#2D2947]">{category.name}</span>
                  </div>
                  <span className="text-[#2D2947]">{category.amount}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${category.percent}%` }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-2 pb-6"
        >
          <Card 
            variant="outlined" 
            onClick={onViewAlerts}
            className="hover:border-[#8B7FE8]/30"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#8B7FE8]/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#8B7FE8]" />
                </div>
                <div>
                  <p className="text-[#2D2947]">Smart Alerts</p>
                  <p className="text-xs text-gray-600">3 new alerts</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>

          <Card 
            variant="outlined"
            onClick={onViewForecast}
            className="hover:border-[#8B7FE8]/30"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#8B7FE8]/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#8B7FE8]" />
                </div>
                <div>
                  <p className="text-[#2D2947]">Spending Forecast</p>
                  <p className="text-xs text-gray-600">Next 30 days prediction</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}