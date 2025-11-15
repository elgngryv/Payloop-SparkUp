import { motion } from "motion/react";
import { CheckCircle, Printer, XCircle } from "lucide-react";
import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";

interface POSConfirmationScreenProps {
  merchant: string;
  amount: number;
  onComplete: () => void;
}

export function POSConfirmationScreen({ merchant, amount, onComplete }: POSConfirmationScreenProps) {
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
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <h1 className="flex-1 text-center">POS confirmation</h1>
      </div>

      <div className="flex-1 px-6 py-8 overflow-auto">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-14 h-14 text-white" />
        </motion.div>

        {/* Success Message */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl text-center mb-3"
        >
          Payment approved!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-600 mb-8"
        >
          Customer can proceed with purchase
        </motion.p>

        {/* Transaction Info */}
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
                <span className="text-gray-600">Payment method</span>
                <span>Payloop Installment</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm">
                <span className="text-gray-600">Time</span>
                <span>
                  {new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </Card>

          {/* Print Receipt */}
          <Card variant="outlined" className="border-dashed">
            <div className="text-center">
              <Printer className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Print receipt for customer</p>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="px-6 pb-8 space-y-3"
      >
        <Button fullWidth onClick={onComplete}>
          Complete transaction
        </Button>
        <Button fullWidth variant="secondary">
          Print receipt
        </Button>
      </motion.div>
    </div>
  );
}