import { useState } from "react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { Check, Calendar, Info, ChevronLeft } from "lucide-react";
import { motion } from "motion/react";

interface InstallmentPlanScreenProps {
  merchant: string;
  amount: number;
  onConfirm: () => void;
  onBack: () => void;
}

export function InstallmentPlanScreen({
  merchant,
  amount,
  onConfirm,
  onBack,
}: InstallmentPlanScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState(6);

  const plans = [
    {
      months: 3,
      monthly: (amount / 3).toFixed(2),
      total: amount,
      interest: 0,
      label: "Faizsiz",
      color: "green",
    },
    {
      months: 6,
      monthly: (amount / 6).toFixed(2),
      total: amount,
      interest: 0,
      label: "Faizsiz",
      color: "green",
    },
    {
      months: 9,
      monthly: ((amount + 5) / 9).toFixed(2),
      total: amount + 5,
      interest: 5,
      label: "Xidmət haqqı",
      color: "orange",
    },
    {
      months: 12,
      monthly: ((amount + 10) / 12).toFixed(2),
      total: amount + 10,
      interest: 10,
      label: "Xidmət haqqı",
      color: "orange",
    },
  ];

  const currentPlan = plans.find((p) => p.months === selectedPlan)!;
  const firstPaymentDate = new Date(2025, 0, 15);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center">Select installment plan</h1>
        <div className="w-6" />
      </div>

      <div className="flex-1 px-6 py-6 overflow-auto">
        {/* Amount Info */}
        <div className="text-center mb-6">
          <p className="text-sm text-gray-600 mb-2">{merchant}</p>
          <p className="text-4xl mb-1">₼{amount.toFixed(2)}</p>
          <p className="text-sm text-gray-500">Select payment period</p>
        </div>

        {/* Plan Options */}
        <div className="space-y-3 mb-6">
          {plans.map((plan) => (
            <Card
              key={plan.months}
              variant="outlined"
              className={`cursor-pointer transition-all ${
                selectedPlan === plan.months
                  ? "border-[#6C63FF] border-2 bg-purple-50"
                  : "border-gray-200"
              }`}
              onClick={() => setSelectedPlan(plan.months)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="mb-1">{plan.months} months</p>
                  <p className="text-2xl text-[#6C63FF]">₼{plan.monthly}/month</p>
                  {plan.interest === 0 ? (
                    <p className="text-sm text-green-600 mt-1">No interest</p>
                  ) : (
                    <p className="text-sm text-orange-600 mt-1">
                      +₼{plan.interest} service fee
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total payment</p>
                  <p>₼{plan.total.toFixed(2)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Payment Details */}
        <Card variant="outlined" className="mb-4">
          <h3 className="mb-4">Payment details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Monthly payment</span>
              <span className="text-xl text-[#6C63FF]">₼{currentPlan.monthly}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Installment period</span>
              <span>{currentPlan.months} months</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">First payment date</span>
              <span>
                {firstPaymentDate.toLocaleDateString("en-US", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            {currentPlan.interest > 0 && (
              <div className="flex justify-between text-orange-600">
                <span>Service fee</span>
                <span>₼{currentPlan.interest}</span>
              </div>
            )}
            <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
              <span>Total payment</span>
              <span className="text-2xl">₼{currentPlan.total.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6 pb-8 pt-4 bg-white border-t border-gray-100">
        <Button fullWidth onClick={onConfirm}>
          Confirm and pay
        </Button>
        <p className="text-center text-xs text-gray-500 mt-3">
          By continuing you accept the terms and conditions
        </p>
      </div>
    </div>
  );
}