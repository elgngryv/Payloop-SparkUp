import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { 
  ArrowLeft,
  TrendingUp,
  AlertCircle,
  Calendar,
  DollarSign,
  Target
} from "lucide-react";
import { motion } from "motion/react";

interface SpendingPredictionsScreenProps {
  onBack: () => void;
  onAdjustPlan?: () => void;
  onSetBudget?: () => void;
}

export function SpendingPredictionsScreen({ 
  onBack,
  onAdjustPlan,
  onSetBudget 
}: SpendingPredictionsScreenProps) {
  // Mock data for the forecast chart
  const forecastData = [
    { day: 1, actual: 28, predicted: null },
    { day: 5, actual: 52, predicted: null },
    { day: 10, actual: 85, predicted: null },
    { day: 15, actual: 115, predicted: null },
    { day: 20, actual: 145, predicted: 180 },
    { day: 25, actual: null, predicted: 220 },
    { day: 30, actual: null, predicted: 270 },
  ];

  const maxValue = 300;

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
          <h1 className="text-white text-2xl">Spending Forecast</h1>
        </div>
        <p className="text-gray-400 text-sm">
          AI-powered predictions for the next 30 days
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {/* AI Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card variant="elevated" className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-200">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-[#2D2947] mb-2">Budget Alert</h3>
                <p className="text-sm text-gray-700">
                  If you continue at this pace, you may <span className="font-medium text-red-600">exceed your monthly budget by ₼120</span>.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Forecast Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#2D2947]">30-Day Forecast</h3>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-[#8B7FE8] rounded-full" />
                  <span className="text-gray-600">Actual</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-orange-400 rounded-full" />
                  <span className="text-gray-600">Predicted</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="relative h-48 mb-4">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
                <span>₼{maxValue}</span>
                <span>₼{maxValue * 0.75}</span>
                <span>₼{maxValue * 0.5}</span>
                <span>₼{maxValue * 0.25}</span>
                <span>₼0</span>
              </div>

              {/* Chart area */}
              <div className="ml-10 h-full border-l border-b border-gray-200 relative">
                {/* Grid lines */}
                {[0, 25, 50, 75, 100].map((percent) => (
                  <div
                    key={percent}
                    className="absolute w-full border-t border-gray-100"
                    style={{ bottom: `${percent}%` }}
                  />
                ))}

                {/* Data points and lines */}
                <svg className="absolute inset-0 w-full h-full overflow-visible">
                  {/* Actual spending line */}
                  <motion.polyline
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    points={forecastData
                      .filter(d => d.actual !== null)
                      .map((d, i, arr) => {
                        const x = (d.day / 30) * 100;
                        const y = 100 - ((d.actual! / maxValue) * 100);
                        return `${x}%,${y}%`;
                      })
                      .join(" ")}
                    fill="none"
                    stroke="#8B7FE8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Predicted spending line */}
                  <motion.polyline
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    points={forecastData
                      .filter(d => d.predicted !== null)
                      .map((d, i, arr) => {
                        const x = (d.day / 30) * 100;
                        const y = 100 - ((d.predicted! / maxValue) * 100);
                        return `${x}%,${y}%`;
                      })
                      .join(" ")}
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Actual data points */}
                  {forecastData
                    .filter(d => d.actual !== null)
                    .map((d, i) => {
                      const x = (d.day / 30) * 100;
                      const y = 100 - ((d.actual! / maxValue) * 100);
                      return (
                        <motion.circle
                          key={`actual-${i}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2 + i * 0.1 }}
                          cx={`${x}%`}
                          cy={`${y}%`}
                          r="4"
                          fill="#8B7FE8"
                        />
                      );
                    })}

                  {/* Predicted data points */}
                  {forecastData
                    .filter(d => d.predicted !== null)
                    .map((d, i) => {
                      const x = (d.day / 30) * 100;
                      const y = 100 - ((d.predicted! / maxValue) * 100);
                      return (
                        <motion.circle
                          key={`predicted-${i}`}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          cx={`${x}%`}
                          cy={`${y}%`}
                          r="4"
                          fill="#fb923c"
                        />
                      );
                    })}
                </svg>

                {/* X-axis labels */}
                <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-xs text-gray-500">
                  <span>Day 1</span>
                  <span>Day 15</span>
                  <span>Day 30</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-3"
        >
          <Card variant="outlined" className="bg-gradient-to-br from-[#8B7FE8]/5 to-[#A895FF]/5">
            <div className="flex flex-col gap-2">
              <Calendar className="w-6 h-6 text-[#8B7FE8]" />
              <p className="text-xs text-gray-600">Current Spending</p>
              <p className="text-xl text-[#2D2947]">₼145</p>
            </div>
          </Card>

          <Card variant="outlined" className="bg-gradient-to-br from-orange-50 to-orange-100/50">
            <div className="flex flex-col gap-2">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <p className="text-xs text-gray-600">Predicted Total</p>
              <p className="text-xl text-orange-600">₼270</p>
            </div>
          </Card>

          <Card variant="outlined" className="bg-gradient-to-br from-green-50 to-green-100/50">
            <div className="flex flex-col gap-2">
              <Target className="w-6 h-6 text-green-600" />
              <p className="text-xs text-gray-600">Your Budget</p>
              <p className="text-xl text-green-600">₼150</p>
            </div>
          </Card>

          <Card variant="outlined" className="bg-gradient-to-br from-red-50 to-red-100/50">
            <div className="flex flex-col gap-2">
              <DollarSign className="w-6 h-6 text-red-600" />
              <p className="text-xs text-gray-600">Over Budget</p>
              <p className="text-xl text-red-600">+₼120</p>
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3 pb-6"
        >
          <Button 
            variant="primary" 
            fullWidth
            onClick={onAdjustPlan}
          >
            Adjust Plan
          </Button>
          <Button 
            variant="outline" 
            fullWidth
            onClick={onSetBudget}
          >
            Set Budget
          </Button>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card variant="outlined" className="bg-blue-50/50 border-blue-200">
            <p className="text-sm text-gray-700">
              <span className="font-medium">AI Tip:</span> Your spending typically increases on weekends. Consider setting daily limits to stay on track.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
