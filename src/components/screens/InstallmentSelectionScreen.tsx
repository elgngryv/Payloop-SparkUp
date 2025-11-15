import { useState } from "react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { AppBar } from "../design-system/AppBar";
import { Calendar, TrendingDown, Check } from "lucide-react";
import { motion } from "motion/react";

interface InstallmentSelectionScreenProps {
  merchant: string;
  amount: number;
  onConfirm: (plan: { term: number; monthly: number }) => void;
  onBack: () => void;
}

export function InstallmentSelectionScreen({
  merchant,
  amount,
  onConfirm,
  onBack,
}: InstallmentSelectionScreenProps) {
  const [selectedTerm, setSelectedTerm] = useState(6);

  const plans = [
    { term: 3, monthly: (amount / 3).toFixed(2), total: amount, fee: 0 },
    { term: 6, monthly: (amount / 6).toFixed(2), total: amount, fee: 0 },
    { term: 9, monthly: (amount / 9).toFixed(2), total: amount, fee: 5 },
    { term: 12, monthly: (amount / 12).toFixed(2), total: amount + 10, fee: 10 },
  ];

  const selectedPlan = plans.find((p) => p.term === selectedTerm)!;
  const firstPaymentDate = new Date(2025, 0, 15);

  return (
    <div className="flex flex-col h-full bg-white">
      <AppBar onBack={onBack} title="Taksit planı" />

      <div className="flex-1 px-6 py-6 overflow-auto">
        {/* Purchase Info */}
        <Card variant="elevated" className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                🛒
              </div>
              <div>
                <p className="text-sm text-gray-600">Mağaza</p>
                <h3>{merchant}</h3>
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-600">Məbləğ</span>
              <span className="text-2xl">₼{amount.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Term Selection */}
        <div className="mb-6">
          <h3 className="mb-4">Taksit müddətini seçin</h3>
          <div className="grid grid-cols-2 gap-3">
            {plans.map((plan) => (
              <motion.div
                key={plan.term}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTerm(plan.term)}
              >
                <Card
                  variant="outlined"
                  className={`relative cursor-pointer transition-all ${
                    selectedTerm === plan.term
                      ? "border-[#6C63FF] bg-[#F5F5FF]"
                      : "border-gray-200"
                  }`}
                >
                  {selectedTerm === plan.term && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#6C63FF] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="text-center">
                    <p className="text-2xl mb-1">{plan.term}</p>
                    <p className="text-sm text-gray-600 mb-2">ay</p>
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-600">Aylıq</p>
                      <p className="text-lg">₼{plan.monthly}</p>
                    </div>
                    {plan.fee > 0 && (
                      <p className="text-xs text-orange-600 mt-1">
                        +₼{plan.fee} xidmət haqqı
                      </p>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Payment Summary */}
        <Card className="bg-[#F5F5FF] border-0 mb-6">
          <h3 className="mb-4">Ödəniş məlumatı</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Aylıq ödəniş</span>
              <span className="text-xl">₼{selectedPlan.monthly}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Müddət</span>
              <span>{selectedPlan.term} ay</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">İlk ödəniş tarixi</span>
              <span>
                {firstPaymentDate.toLocaleDateString("az-AZ", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            {selectedPlan.fee > 0 && (
              <div className="flex justify-between text-orange-600">
                <span>Xidmət haqqı</span>
                <span>₼{selectedPlan.fee}</span>
              </div>
            )}
            <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
              <span>Ümumi ödəniş</span>
              <span className="text-2xl">₼{selectedPlan.total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Benefits */}
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Calendar className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Hər ayın 15-də avtomatik ödəniş
            </p>
          </div>
          <div className="flex items-start gap-2">
            <TrendingDown className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              0% faizlə, əlavə ödəniş yoxdur
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8 pt-4 bg-white border-t border-gray-100">
        <Button
          fullWidth
          onClick={() => onConfirm({ term: selectedTerm, monthly: parseFloat(selectedPlan.monthly) })}
        >
          Təsdiq et
        </Button>
      </div>
    </div>
  );
}
