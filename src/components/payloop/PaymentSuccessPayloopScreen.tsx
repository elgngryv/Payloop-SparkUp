import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { motion } from "motion/react";
import { CheckCircle2, Calendar, Home, Download } from "lucide-react";

interface PaymentSuccessPayloopScreenProps {
  merchant: string;
  amount: number;
  installments: number;
  monthly: number;
  onViewSchedule: () => void;
  onReturnHome: () => void;
}

export function PaymentSuccessPayloopScreen({
  merchant,
  amount,
  installments,
  monthly,
  onViewSchedule,
  onReturnHome,
}: PaymentSuccessPayloopScreenProps) {
  const receiptId = `PL${Date.now().toString().slice(-8)}`;
  const transactionDate = new Date().toLocaleDateString("az-AZ", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-green-50 to-white">
      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative mx-auto mb-6"
        >
          <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-20 h-20 text-green-600" />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <span className="text-2xl">✨</span>
          </motion.div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl mb-2">Payment successful!</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 mb-8"
        >
          Your purchase has been completed
        </motion.div>

        {/* Transaction Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full"
        >
          <Card variant="outlined" className="mb-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Merchant</span>
                <span>{merchant}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount</span>
                <span className="text-xl">₼{amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Installment plan</span>
                <span>{installments} months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly payment</span>
                <span className="text-[#6C63FF]">₼{monthly}</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm">
                <span className="text-gray-600">Transaction ID</span>
                <span className="font-mono">{receiptId}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="px-6 pb-8 space-y-3"
      >
        <Button fullWidth onClick={onViewSchedule}>
          <Calendar className="w-5 h-5" />
          View payment schedule
        </Button>
        <Button fullWidth variant="secondary" onClick={onReturnHome}>
          <Home className="w-5 h-5" />
          Return to home
        </Button>
      </motion.div>
    </div>
  );
}