import { useState } from "react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { 
  ArrowLeft,
  Sparkles,
  DollarSign,
  ShoppingBag,
  Utensils,
  Zap,
  Home,
  MoreHorizontal,
  CheckCircle
} from "lucide-react";
import { motion } from "motion/react";

interface BudgetAssistantScreenProps {
  onBack: () => void;
  onSaveBudget?: (budget: number) => void;
}

export function BudgetAssistantScreen({ 
  onBack,
  onSaveBudget 
}: BudgetAssistantScreenProps) {
  const [step, setStep] = useState<"budget" | "categories">("budget");
  const [selectedBudget, setSelectedBudget] = useState<number | null>(null);
  const [customBudget, setCustomBudget] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const budgetPresets = [
    { amount: 200, label: "₼200", description: "Light spender" },
    { amount: 300, label: "₼300", description: "Moderate" },
    { amount: 500, label: "₼500", description: "Flexible" },
  ];

  const categories = [
    { id: "clothing", name: "Clothing", icon: <ShoppingBag className="w-5 h-5" />, color: "#8B7FE8" },
    { id: "food", name: "Food & Dining", icon: <Utensils className="w-5 h-5" />, color: "#6C63FF" },
    { id: "electronics", name: "Electronics", icon: <Zap className="w-5 h-5" />, color: "#A895FF" },
    { id: "home", name: "Home & Living", icon: <Home className="w-5 h-5" />, color: "#B8A5FF" },
    { id: "other", name: "Other", icon: <MoreHorizontal className="w-5 h-5" />, color: "#8B7FE8" },
  ];

  const toggleCategory = (id: string) => {
    setSelectedCategories(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    if (selectedBudget) {
      onSaveBudget?.(selectedBudget);
    }
  };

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
            <Sparkles className="w-6 h-6 text-[#A895FF]" />
            <h1 className="text-white text-2xl">Budget Assistant</h1>
          </div>
        </div>
        <p className="text-gray-400 text-sm">
          Let AI help you set up a personalized budget
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className={`flex-1 h-1 rounded-full ${step === "budget" || step === "categories" ? "bg-[#8B7FE8]" : "bg-gray-200"}`} />
          <div className={`flex-1 h-1 rounded-full ${step === "categories" ? "bg-[#8B7FE8]" : "bg-gray-200"}`} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-gray-600">Monthly Budget</span>
          <span className="text-xs text-gray-600">Watch Categories</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {step === "budget" ? (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* AI Question */}
            <div className="bg-gradient-to-br from-[#8B7FE8]/10 to-[#A895FF]/5 rounded-2xl p-5 border border-[#8B7FE8]/20">
              <div className="flex gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[#2D2947] mb-1">Let's set your monthly budget</h3>
                  <p className="text-sm text-gray-600">
                    Based on your spending history, I recommend starting with ₼300/month.
                  </p>
                </div>
              </div>
            </div>

            {/* Budget Presets */}
            <div>
              <h3 className="text-[#2D2947] mb-3">Quick presets</h3>
              <div className="grid grid-cols-3 gap-3">
                {budgetPresets.map((preset) => (
                  <motion.div
                    key={preset.amount}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      onClick={() => setSelectedBudget(preset.amount)}
                      variant="outlined"
                      className={`text-center cursor-pointer transition-all ${
                        selectedBudget === preset.amount
                          ? "border-[#8B7FE8] border-2 bg-[#8B7FE8]/5"
                          : "hover:border-[#8B7FE8]/30"
                      }`}
                    >
                      <DollarSign className={`w-6 h-6 mx-auto mb-2 ${
                        selectedBudget === preset.amount ? "text-[#8B7FE8]" : "text-gray-400"
                      }`} />
                      <p className={`mb-1 ${
                        selectedBudget === preset.amount ? "text-[#8B7FE8]" : "text-[#2D2947]"
                      }`}>
                        {preset.label}
                      </p>
                      <p className="text-xs text-gray-600">{preset.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Custom Budget */}
            <div>
              <h3 className="text-[#2D2947] mb-3">Or set a custom amount</h3>
              <Card variant="outlined">
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-gray-400">₼</span>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={customBudget}
                    onChange={(e) => {
                      setCustomBudget(e.target.value);
                      setSelectedBudget(parseInt(e.target.value) || null);
                    }}
                    className="flex-1 text-xl text-[#2D2947] outline-none bg-transparent"
                  />
                </div>
              </Card>
            </div>

            {/* Info Card */}
            <Card variant="outlined" className="bg-blue-50/50 border-blue-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium">💡 Tip:</span> You can always adjust your budget later based on your spending patterns.
              </p>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* AI Question */}
            <div className="bg-gradient-to-br from-[#8B7FE8]/10 to-[#A895FF]/5 rounded-2xl p-5 border border-[#8B7FE8]/20">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[#2D2947] mb-1">Which categories should we watch?</h3>
                  <p className="text-sm text-gray-600">
                    I'll alert you when spending in these categories gets high.
                  </p>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-[#2D2947] mb-3">Select categories to monitor</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <motion.div
                    key={category.id}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      onClick={() => toggleCategory(category.id)}
                      variant="outlined"
                      className={`cursor-pointer transition-all ${
                        selectedCategories.includes(category.id)
                          ? "border-[#8B7FE8] border-2 bg-[#8B7FE8]/5"
                          : "hover:border-[#8B7FE8]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${category.color}20` }}
                          >
                            <div style={{ color: category.color }}>
                              {category.icon}
                            </div>
                          </div>
                          <span className="text-[#2D2947]">{category.name}</span>
                        </div>
                        {selectedCategories.includes(category.id) && (
                          <CheckCircle className="w-5 h-5 text-[#8B7FE8]" />
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recommendation */}
            <Card variant="outlined" className="bg-green-50/50 border-green-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium">✨ AI Suggestion:</span> Based on your history, I recommend monitoring Clothing and Food & Dining.
              </p>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 border-t border-gray-200 space-y-3">
        {step === "budget" ? (
          <>
            <Button
              variant="primary"
              fullWidth
              disabled={!selectedBudget}
              onClick={() => setStep("categories")}
            >
              Continue
            </Button>
            <Button variant="ghost" fullWidth onClick={onBack}>
              Skip for now
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="primary"
              fullWidth
              onClick={handleSave}
            >
              Save Budget
            </Button>
            <Button variant="ghost" fullWidth onClick={() => setStep("budget")}>
              Back
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
