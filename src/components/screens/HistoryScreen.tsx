import { useState } from "react";
import { Card } from "../design-system/Card";
import { ChevronLeft, ChevronRight, Check, Clock, AlertCircle } from "lucide-react";

interface HistoryScreenProps {
  onBack: () => void;
  onSelectPayment: (id: string) => void;
}

const activePayments = [
  {
    id: 1,
    merchant: "Zara",
    amount: 150,
    paid: 50,
    total: 150,
    remaining: 2,
    nextPayment: "15 Feb 2024",
    icon: "🏢",
  },
];

const completedPayments = [
  {
    id: 2,
    merchant: "H&M",
    amount: 89.99,
    date: "Completed on 5 Jan 2024",
    icon: "👕",
  },
  {
    id: 3,
    merchant: "Bershka",
    amount: 120,
    date: "Completed on 28 Dec 2023",
    icon: "👗",
  },
];

export function HistoryScreen({ onBack, onSelectPayment }: HistoryScreenProps) {
  const [activeTab, setActiveTab] = useState("active");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <Check className="w-5 h-5 text-green-600" />;
      case "upcoming":
        return <Clock className="w-5 h-5 text-orange-600" />;
      case "active":
        return <Clock className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "paid":
        return "Ödənilib";
      case "upcoming":
        return "Gözləyir";
      case "active":
        return "Aktiv";
      default:
        return "Gecikmiş";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-50 text-green-700";
      case "upcoming":
        return "bg-orange-50 text-orange-700";
      case "active":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-red-50 text-red-700";
    }
  };

  const filteredHistory = activeTab === "active" ? activePayments : completedPayments;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center">Payment history</h1>
        <div className="w-6" />
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === "active"
                ? "bg-[#6C63FF] text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === "completed"
                ? "bg-[#6C63FF] text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="flex-1 px-4 pb-4 overflow-auto space-y-3">
        {filteredHistory.map((item) => (
          <Card
            key={item.id}
            onClick={() => onSelectPayment(item.id.toString())}
            variant="elevated"
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="mb-1">{item.merchant}</h3>
                    <p className="text-sm text-gray-600">
                      {activeTab === "active" ? item.nextPayment : item.date}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded-lg ${getStatusColor(
                        activeTab === "active" ? "active" : "paid"
                      )}`}
                    >
                      {getStatusIcon(activeTab === "active" ? "active" : "paid")}
                      {getStatusText(activeTab === "active" ? "active" : "paid")}
                    </span>
                    {activeTab === "active" && (
                      <span className="text-xs text-gray-600">
                        {item.remaining} payments left
                      </span>
                    )}
                  </div>
                  <p className="text-lg">₼{item.amount.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Button } from "../design-system/Button";