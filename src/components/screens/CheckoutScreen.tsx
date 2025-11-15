import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { ChevronLeft } from "lucide-react";
import { QrCode } from "lucide-react";
import { Hash } from "lucide-react";
import { Sparkles } from "lucide-react";
import { Store } from "lucide-react";
import { CheckCircle } from "lucide-react";

interface CheckoutScreenProps {
  onScanQR: () => void;
  onManualCode: () => void;
  onBack: () => void;
  onShowQR: () => void;
}

export function CheckoutScreen({ onScanQR, onManualCode, onBack, onShowQR }: CheckoutScreenProps) {
  const recentStores = [
    { name: "Bravo Market", logo: "🛒", lastUsed: "Dünən" },
    { name: "Kontakt Home", logo: "🏠", lastUsed: "2 gün əvvəl" },
    { name: "Koton", logo: "👔", lastUsed: "1 həftə əvvəl" },
  ];

  const cartItems = [
    { id: 1, name: "T-Shirt", size: "M", price: 25, quantity: 2 },
    { id: 2, name: "Jeans", size: "32", price: 50, quantity: 1 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const monthlyPayment = subtotal / 3;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 border-b border-gray-100 flex items-center">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center">Cart</h1>
        <div className="w-6" /> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Merchant Info */}
        <Card variant="outlined" className="mb-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🏢</div>
            <div className="flex-1">
              <h3 className="text-gray-900">Zara</h3>
              <p className="text-sm text-gray-500">Port Baku Mall</p>
            </div>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
        </Card>

        {/* Cart Items */}
        <div className="mb-4">
          <h3 className="mb-3">Cart items</h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <Card key={item.id} variant="outlined">
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 mb-1">{item.name}</p>
                    <p className="text-xs text-gray-500 mb-2">{item.size}</p>
                    <p className="text-[#6C63FF]">₼{item.price}</p>
                  </div>
                  <div className="text-sm text-gray-500">x{item.quantity}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Payment Plan */}
        <Card variant="outlined" className="bg-purple-50 border-purple-200">
          <h4 className="text-sm mb-3">Payment plan</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>₼{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Installment (3 months)</span>
              <span className="text-[#6C63FF]">₼{monthlyPayment.toFixed(2)}/month</span>
            </div>
            <div className="pt-2 border-t border-purple-200 flex justify-between">
              <span>Total</span>
              <span className="text-xl text-[#6C63FF]">₼{subtotal.toFixed(2)}</span>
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
          Show QR code to cashier to complete payment
        </p>
      </div>
    </div>
  );
}