import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { Calendar, Percent, FileText, AlertCircle } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { CheckCircle } from "lucide-react";

interface OfferDetailScreenProps {
  onApprove: () => void;
  onBack: () => void;
}

export function OfferDetailScreen({ onApprove, onBack }: OfferDetailScreenProps) {
  const offer = {
    bank: "Kapital Bank",
    logo: "🏦",
    limit: 5000,
    selectedAmount: 1500,
    term: 6,
    monthlyPayment: 250,
    totalPayment: 1500,
    apr: 0,
    fees: {
      service: 0,
      processing: 15,
    },
  };

  const schedule = Array.from({ length: offer.term }, (_, i) => ({
    month: i + 1,
    amount: offer.monthlyPayment,
    date: new Date(2025, i + 1, 15).toLocaleDateString("az-AZ", {
      day: "2-digit",
      month: "short",
    }),
  }));

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header with Image */}
      <div className="relative h-48 bg-gradient-to-br from-[#2D2947] to-[#1F1D35]">
        <button
          onClick={onBack}
          className="absolute top-12 left-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 text-white">
          <div className="text-5xl mb-3">🏢</div>
          <h1 className="text-2xl mb-1">Zara</h1>
          <p className="text-white/80 text-sm">Fashion & Clothing</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 overflow-auto">
        {/* Bank Card */}
        <Card variant="elevated" className="mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl">
              {offer.logo}
            </div>
            <div>
              <h2 className="text-xl mb-1">{offer.bank}</h2>
              <div className="flex items-center gap-2 text-green-600">
                <Percent className="w-4 h-4" />
                <span className="text-sm">Faizsiz taksit</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Kredit limiti</p>
              <p className="text-xl">₼{offer.limit.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">İllik faiz</p>
              <p className="text-xl text-green-600">{offer.apr}%</p>
            </div>
          </div>
        </Card>

        {/* Cost Breakdown */}
        <Card variant="outlined" className="mb-4">
          <h3 className="mb-4">Ödəniş planı</h3>
          
          <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-600">Məbləğ</span>
              <span>₼{offer.selectedAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Müddət</span>
              <span>{offer.term} ay</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Xidmət haqqı</span>
              <span>₼{offer.fees.processing}</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span>Aylıq ödəniş</span>
            <span className="text-2xl text-[#6C63FF]">
              ₼{offer.monthlyPayment.toLocaleString()}
            </span>
          </div>
        </Card>

        {/* Payment Schedule Preview */}
        <Card variant="outlined" className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3>Ödəniş cədvəli</h3>
            <button className="text-[#6C63FF] text-sm">Hamısına bax</button>
          </div>

          <div className="space-y-2">
            {schedule.slice(0, 3).map((payment) => (
              <div
                key={payment.month}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F5F5FF] rounded-lg flex items-center justify-center text-sm">
                    {payment.month}
                  </div>
                  <div>
                    <p className="text-sm">{payment.date}</p>
                  </div>
                </div>
                <p>₼{payment.amount}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Fees Info */}
        <Card className="bg-blue-50 border-0">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm mb-1">
                <strong>Gecikdirmə haqqı:</strong> Günlük 0.1%
              </p>
              <p className="text-sm text-gray-700">
                Ödənişlərinizi vaxtında etməyiniz xahiş olunur
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-4 pb-8 pt-4 bg-white border-t border-gray-100">
        <Button fullWidth onClick={onApprove}>
          Təsdiq et
        </Button>
      </div>
    </div>
  );
}