import { Card } from "../design-system/Card";
import { Button } from "../design-system/Button";
import { QrCode, Calendar, CreditCard, History, Settings, ChevronRight, AlertCircle } from "lucide-react";
import { ChevronLeft, Bell } from "lucide-react";

interface HomeScreenProps {
  onScan: () => void;
  onHistory: () => void;
  onPaymentDetail: () => void;
  onNotifications?: () => void;
  onBack?: () => void;
}

export function HomeScreen({ onScan, onHistory, onPaymentDetail, onNotifications, onBack }: HomeScreenProps) {
  const payments = [
    {
      id: 1,
      merchant: "Zara",
      amount: 150,
      paid: 50,
      total: 150,
      nextPayment: "15 Feb",
      icon: "🏢",
    },
  ];

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-[#2D2947] px-6 pt-4 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          {onBack ? (
            <button onClick={onBack}>
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
          ) : (
            <div className="w-6" />
          )}
          <h1 className="text-white">Payloop</h1>
          <button onClick={onNotifications || (() => {})}>
            <Bell className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Quick Stats */}
        <Card className="bg-gradient-to-br from-[#8B7FE8] to-[#A895FF] text-white border-0">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Mövcud limit</p>
              <p className="text-3xl">₼4,708</p>
            </div>
            <CreditCard className="w-12 h-12 opacity-50" />
          </div>
          <div className="pt-3 border-t border-white/20 flex justify-between text-sm">
            <div>
              <p className="opacity-90">Ümumi limit</p>
              <p>₼5,000</p>
            </div>
            <div className="text-right">
              <p className="opacity-90">İstifadə olunan</p>
              <p>₼292</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6 overflow-auto">
        {/* This Month Due */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2>Bu ayın ödənişləri</h2>
            <span className="text-2xl">₼166.83</span>
          </div>
          
          {payments[0] && (
            <Card variant="elevated" onClick={() => onPaymentDetail(payments[0].id)}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">Yaxınlaşan ödəniş</h3>
                  <p className="text-sm text-gray-600">{payments[0].merchant}</p>
                </div>
                <div className="text-right">
                  <p>₼{payments[0].amount}</p>
                  <p className="text-sm text-gray-600">{payments[0].nextPayment}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="mb-3">Tez əməliyyatlar</h2>
          <div className="grid grid-cols-2 gap-3">
            <Card onClick={onScan} variant="outlined">
              <div className="text-center py-3">
                <div className="w-14 h-14 bg-[#F5F5FF] rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <QrCode className="w-7 h-7 text-[#6C63FF]" />
                </div>
                <p>QR skan et</p>
              </div>
            </Card>
            <Card onClick={onHistory} variant="outlined">
              <div className="text-center py-3">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <History className="w-7 h-7 text-gray-600" />
                </div>
                <p>Tarixçə</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Upcoming Payments */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2>Gələcək ödənişlər</h2>
            <button onClick={onHistory} className="text-[#6C63FF] text-sm">
              Hamısı
            </button>
          </div>
          <div className="space-y-2">
            {payments.slice(0, 3).map((payment) => (
              <Card
                key={payment.id}
                onClick={() => onPaymentDetail(payment.id)}
                variant="outlined"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                    🛒
                  </div>
                  <div className="flex-1">
                    <p className="text-sm mb-1">{payment.merchant}</p>
                    <p className="text-xs text-gray-500">Next payment: {payment.nextPayment}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#6C63FF] mb-1">₼{payment.amount}</p>
                    <p className="text-xs text-gray-500">
                      {Math.round((payment.paid / payment.total) * 100)}% paid
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-100 px-6 py-3">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-[#6C63FF]">
            <div className="w-6 h-6 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xs">Ana səhifə</span>
          </button>
          <button onClick={onHistory} className="flex flex-col items-center gap-1 text-gray-400">
            <History className="w-6 h-6" />
            <span className="text-xs">Tarixçə</span>
          </button>
          <button onClick={onScan} className="flex flex-col items-center gap-1 text-gray-400">
            <div className="w-14 h-14 bg-[#6C63FF] rounded-2xl flex items-center justify-center -mt-6 shadow-lg">
              <QrCode className="w-7 h-7 text-white" />
            </div>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Calendar className="w-6 h-6" />
            <span className="text-xs">Cədvəl</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Settings className="w-6 h-6" />
            <span className="text-xs">Tənzimləmələr</span>
          </button>
        </div>
      </div>
    </div>
  );
}