import { ChevronLeft, MoreVertical, AlertTriangle, Check, Clock, CheckCircle, Calendar } from "lucide-react";
import { Card } from "../design-system/Card";
import { Button } from "../design-system/Button";

interface PaymentDetailScreenProps {
  onBack: () => void;
  onPayNow: () => void;
}

export function PaymentDetailScreen({ onBack, onPayNow }: PaymentDetailScreenProps) {
  const payment = {
    merchant: "Bravo Market",
    totalAmount: 125.50,
    paidAmount: 0,
    remainingAmount: 125.50,
    installments: [
      { month: 1, amount: 41.83, date: "15 Yan 2025", status: "upcoming", daysUntil: 5 },
      { month: 2, amount: 41.83, date: "15 Fev 2025", status: "pending" },
      { month: 3, amount: 41.84, date: "15 Mar 2025", status: "pending" },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <Check className="w-5 h-5 text-green-600" />;
      case "upcoming":
        return <Clock className="w-5 h-5 text-orange-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center">Payment details</h1>
        <button>
          <MoreVertical className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 px-4 py-4 overflow-auto">
        {/* Next Payment Warning */}
        <Card className="bg-orange-50 border-0 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="mb-1 text-orange-900">Yaxınlaşan ödəniş</h3>
              <p className="text-sm text-orange-700">
                5 gün sonra - 15 Yanvar 2025
              </p>
              <p className="mt-2 text-xl text-orange-900">₼41.83</p>
            </div>
          </div>
        </Card>

        {/* Merchant Info */}
        <Card variant="outlined">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-4xl">🏢</div>
            <div className="flex-1">
              <h2>Zara</h2>
              <p className="text-sm text-gray-500">Port Baku Mall</p>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Purchase date</span>
              <span>15 Jan 2024</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total amount</span>
              <span className="text-xl">₼150.00</span>
            </div>
          </div>
        </Card>

        {/* Payment Progress */}
        <Card variant="outlined">
          <h3 className="mb-4">Payment progress</h3>
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">1 of 3 payments made</span>
              <span className="text-[#6C63FF]">33%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#6C63FF] rounded-full" style={{ width: "33%" }} />
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Paid</span>
            <span>₼50.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Remaining</span>
            <span className="text-[#6C63FF]">₼100.00</span>
          </div>
        </Card>

        {/* Payment Schedule */}
        <div>
          <h3 className="mb-3">Payment schedule</h3>
          <div className="space-y-3">
            {/* Payment 1 - Completed */}
            <Card variant="outlined" className="bg-green-50 border-green-200">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div className="flex-1">
                  <p className="text-sm mb-1">1st payment</p>
                  <p className="text-xs text-gray-500">Paid on 15 Jan 2024</p>
                </div>
                <span className="text-gray-900">₼50.00</span>
              </div>
            </Card>

            {/* Payment 2 - Upcoming */}
            <Card variant="outlined" className="bg-purple-50 border-purple-200">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#6C63FF]" />
                <div className="flex-1">
                  <p className="text-sm mb-1">2nd payment</p>
                  <p className="text-xs text-gray-500">Due on 15 Feb 2024</p>
                </div>
                <span className="text-[#6C63FF]">₼50.00</span>
              </div>
            </Card>

            {/* Payment 3 - Scheduled */}
            <Card variant="outlined">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <p className="text-sm mb-1">3rd payment</p>
                  <p className="text-xs text-gray-500">Scheduled for 15 Mar 2024</p>
                </div>
                <span className="text-gray-900">₼50.00</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 pt-4 bg-white border-t border-gray-100 space-y-3">
        <Button fullWidth variant="primary">
          Make early payment
        </Button>
        <Button fullWidth variant="secondary">
          Download receipt
        </Button>
      </div>
    </div>
  );
}