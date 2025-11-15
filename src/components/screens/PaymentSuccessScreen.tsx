import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { motion } from "motion/react";
import { CheckCircle, Download, Calendar, Home } from "lucide-react";

interface PaymentSuccessScreenProps {
  merchant: string;
  amount: number;
  term: number;
  monthly: number;
  onViewSchedule: () => void;
  onGoHome: () => void;
}

export function PaymentSuccessScreen({
  merchant,
  amount,
  term,
  monthly,
  onViewSchedule,
  onGoHome,
}: PaymentSuccessScreenProps) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-green-50 to-white">
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle className="w-14 h-14 text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl mb-3"
        >
          Payment successful!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 mb-8"
        >
          Your purchase has been completed
        </motion.p>

        {/* Payment Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full"
        >
          <Card variant="outlined" className="mb-6">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount</span>
                <span className="text-xl">₼{amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Merchant</span>
                <span>{merchant}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly payment</span>
                <span className="text-[#6C63FF]">₼{(amount / 3).toFixed(2)} x 3</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm">
                <span className="text-gray-600">First payment</span>
                <span>
                  {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="px-6 pb-8 space-y-3"
      >
        <Button fullWidth onClick={onViewSchedule}>
          <Calendar className="w-5 h-5" />
          View payment schedule
        </Button>
        <Button fullWidth variant="secondary" onClick={onGoHome}>
          Return to home
        </Button>
      </motion.div>
    </div>
  );
}