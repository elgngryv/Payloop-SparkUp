import { Card } from "../design-system/Card";
import { Button } from "../design-system/Button";
import { Check } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { QrCode } from "lucide-react";
import { useState } from "react";

interface ZaraCheckoutScreenProps {
  onShowQR: () => void;
  onBack?: () => void;
}

export function ZaraCheckoutScreen({ onShowQR, onBack }: ZaraCheckoutScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  const paymentMethods = [
    { id: "card", name: "Kart ilə ödəniş", icon: "💳" },
    { id: "cash", name: "Nağd ödəniş", icon: "💵" },
    { id: "payloop", name: "Payloop - Taksitlə", icon: "🔄", highlight: true },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        {onBack && (
          <button onClick={onBack} className="mr-3">
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <h1 className="flex-1 text-center">Cart</h1>
        <div className="w-6" /> {/* Spacer for centering */}
      </div>

      <div className="flex-1 px-6 py-6 overflow-auto">
        {/* Cart Items */}
        <div className="mb-4">
          <h3 className="mb-3">Cart (2 items)</h3>
          <div className="space-y-3">
            <Card variant="outlined">
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm mb-1">Cotton T-shirt</p>
                  <p className="text-xs text-gray-500 mb-2">Size: M • Color: White</p>
                  <p className="text-[#6C63FF]">₼45.00</p>
                </div>
                <div className="text-sm text-gray-500">x1</div>
              </div>
            </Card>

            <Card variant="outlined">
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm mb-1">Slim Fit Jeans</p>
                  <p className="text-xs text-gray-500 mb-2">Size: 32 • Color: Blue</p>
                  <p className="text-[#6C63FF]">₼89.90</p>
                </div>
                <div className="text-sm text-gray-500">x1</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Payment Summary */}
        <Card variant="outlined" className="bg-purple-50 border-purple-200">
          <h4 className="text-sm mb-3">Payment summary</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>₼134.90</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Discount</span>
              <span className="text-green-600">-₼10.00</span>
            </div>
            <div className="pt-2 border-t border-purple-200 flex justify-between">
              <span>Total</span>
              <span className="text-xl text-[#6C63FF]">₼124.90</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Action */}
      <div className="px-6 pb-8 pt-4 bg-white border-t border-gray-100">
        <Button fullWidth onClick={onShowQR}>
          <QrCode className="w-5 h-5" />
          Show QR code
        </Button>
        <p className="text-center text-xs text-gray-500 mt-3">
          Show this QR code to cashier at checkout
        </p>
      </div>
    </div>
  );
}