import { useState } from "react";
import { Card } from "../design-system/Card";
import { 
  ArrowLeft,
  AlertTriangle,
  Calendar,
  TrendingUp,
  ShieldAlert,
  DollarSign,
  Lightbulb
} from "lucide-react";
import { motion } from "motion/react";

interface SmartAlertsScreenProps {
  onBack: () => void;
}

export function SmartAlertsScreen({ onBack }: SmartAlertsScreenProps) {
  const [activeTab, setActiveTab] = useState<"all" | "payments" | "overspending" | "opportunities">("all");

  const alerts = [
    {
      id: "1",
      type: "overspending",
      icon: <AlertTriangle className="w-5 h-5 text-white" />,
      gradient: "from-orange-500 to-orange-600",
      title: "Close to spending target",
      description: "You are close to your spending target for Clothing category. ₼15 remaining this month.",
      time: "2 hours ago",
      severity: "warning",
    },
    {
      id: "2",
      type: "payments",
      icon: <Calendar className="w-5 h-5 text-white" />,
      gradient: "from-[#8B7FE8] to-[#A895FF]",
      title: "Upcoming payment due",
      description: "Your Zara purchase payment of ₼85 is due in 2 days on March 18th.",
      time: "5 hours ago",
      severity: "info",
    },
    {
      id: "3",
      type: "overspending",
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      gradient: "from-red-500 to-red-600",
      title: "Unusual spending detected",
      description: "Your Restaurant spending is 40% higher than usual this week (₼120 vs avg ₼85).",
      time: "1 day ago",
      severity: "alert",
    },
    {
      id: "4",
      type: "opportunities",
      icon: <Lightbulb className="w-5 h-5 text-white" />,
      gradient: "from-green-500 to-green-600",
      title: "Savings opportunity",
      description: "Switch your ₼450 purchase to 6-month plan and reduce monthly payment by ₼28.",
      time: "1 day ago",
      severity: "success",
    },
    {
      id: "5",
      type: "payments",
      icon: <ShieldAlert className="w-5 h-5 text-white" />,
      gradient: "from-[#6C63FF] to-[#8B7FE8]",
      title: "Payment reminder set",
      description: "You'll receive a notification 2 days before your ₼120 payment is due.",
      time: "2 days ago",
      severity: "info",
    },
    {
      id: "6",
      type: "opportunities",
      icon: <DollarSign className="w-5 h-5 text-white" />,
      gradient: "from-green-500 to-green-600",
      title: "Early payment bonus",
      description: "Pay your ₼200 Electronics purchase early and save ₼8 in fees.",
      time: "3 days ago",
      severity: "success",
    },
  ];

  const tabs = [
    { id: "all", label: "All" },
    { id: "payments", label: "Payments" },
    { id: "overspending", label: "Overspending" },
    { id: "opportunities", label: "Opportunities" },
  ];

  const filteredAlerts = activeTab === "all" 
    ? alerts 
    : alerts.filter(alert => alert.type === activeTab);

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
          <h1 className="text-white text-2xl">Smart Alerts</h1>
        </div>
        <p className="text-gray-400 text-sm">
          Stay informed about your spending patterns
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-[#8B7FE8] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {filteredAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <ShieldAlert className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-[#2D2947] mb-2">No alerts in this category</h3>
            <p className="text-sm text-gray-600">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        ) : (
          <div className="space-y-3 pb-6">
            {filteredAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card variant="elevated" className="border border-gray-100">
                  <div className="flex gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${alert.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      {alert.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-[#2D2947]">{alert.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs whitespace-nowrap ${
                          alert.severity === "alert" ? "bg-red-50 text-red-600" :
                          alert.severity === "warning" ? "bg-orange-50 text-orange-600" :
                          alert.severity === "success" ? "bg-green-50 text-green-600" :
                          "bg-blue-50 text-blue-600"
                        }`}>
                          {alert.severity === "alert" ? "Alert" :
                           alert.severity === "warning" ? "Warning" :
                           alert.severity === "success" ? "Opportunity" :
                           "Info"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {alert.description}
                      </p>
                      <p className="text-xs text-gray-400">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
