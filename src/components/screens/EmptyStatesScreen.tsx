import { Button } from "../design-system/Button";
import { AppBar } from "../design-system/AppBar";
import { Card } from "../design-system/Card";
import { AlertCircle, WifiOff, CreditCard, Clock, XCircle } from "lucide-react";
import { useState } from "react";

interface EmptyStatesScreenProps {
  onBack: () => void;
  onAction?: () => void;
}

export function EmptyStatesScreen({ onBack, onAction }: EmptyStatesScreenProps) {
  const [selectedState, setSelectedState] = useState<
    "insufficient" | "expired" | "offline" | "no-history" | "error"
  >("insufficient");

  const states = {
    insufficient: {
      icon: <CreditCard className="w-16 h-16 text-orange-600" />,
      title: "Kifayət qədər limit yoxdur",
      description: "Bu məbləği ödəmək üçün limitiniz çatmır. Daha az məbləğ seçin və ya digər bankları yoxlayın.",
      action: "Limitə bax",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100",
    },
    expired: {
      icon: <Clock className="w-16 h-16 text-red-600" />,
      title: "QR kod vaxtı keçib",
      description: "Bu QR kodun etibarlılıq müddəti bitib. Yeni QR kod üçün kassirə müraciət edin.",
      action: "Yenidən skan et",
      bgColor: "bg-red-50",
      iconBg: "bg-red-100",
    },
    offline: {
      icon: <WifiOff className="w-16 h-16 text-gray-600" />,
      title: "İnternet bağlantısı yoxdur",
      description: "Əməliyyatı davam etdirmək üçün internet bağlantınızı yoxlayın.",
      action: "Yenidən cəhd et",
      bgColor: "bg-gray-50",
      iconBg: "bg-gray-100",
    },
    "no-history": {
      icon: <AlertCircle className="w-16 h-16 text-blue-600" />,
      title: "Hələ ödəniş yoxdur",
      description: "İlk alış-verişinizi etdikdən sonra ödəniş tarixçəniz burada görünəcək.",
      action: "İlk alışa başla",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
    },
    error: {
      icon: <XCircle className="w-16 h-16 text-red-600" />,
      title: "Nəsə səhv getdi",
      description: "Əməliyyat zamanı xəta baş verdi. Yenidən cəhd edin və ya dəstək komandası ilə əlaqə saxlayın.",
      action: "Yenidən cəhd et",
      bgColor: "bg-red-50",
      iconBg: "bg-red-100",
    },
  };

  const currentState = states[selectedState];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <AppBar onBack={onBack} title="Boş vəziyyətlər" />

      {/* State Selector */}
      <div className="px-4 py-4">
        <Card variant="outlined">
          <p className="text-sm text-gray-600 mb-3">Test üçün vəziyyət seçin:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSelectedState("insufficient")}
              className={`p-2 text-sm rounded-lg border-2 transition-all ${
                selectedState === "insufficient"
                  ? "border-[#6C63FF] bg-[#F5F5FF]"
                  : "border-gray-200"
              }`}
            >
              Limit çatmır
            </button>
            <button
              onClick={() => setSelectedState("expired")}
              className={`p-2 text-sm rounded-lg border-2 transition-all ${
                selectedState === "expired"
                  ? "border-[#6C63FF] bg-[#F5F5FF]"
                  : "border-gray-200"
              }`}
            >
              QR vaxtı keçib
            </button>
            <button
              onClick={() => setSelectedState("offline")}
              className={`p-2 text-sm rounded-lg border-2 transition-all ${
                selectedState === "offline"
                  ? "border-[#6C63FF] bg-[#F5F5FF]"
                  : "border-gray-200"
              }`}
            >
              Offline
            </button>
            <button
              onClick={() => setSelectedState("no-history")}
              className={`p-2 text-sm rounded-lg border-2 transition-all ${
                selectedState === "no-history"
                  ? "border-[#6C63FF] bg-[#F5F5FF]"
                  : "border-gray-200"
              }`}
            >
              Boş tarixçə
            </button>
            <button
              onClick={() => setSelectedState("error")}
              className={`p-2 text-sm rounded-lg border-2 transition-all col-span-2 ${
                selectedState === "error"
                  ? "border-[#6C63FF] bg-[#F5F5FF]"
                  : "border-gray-200"
              }`}
            >
              Ümumi xəta
            </button>
          </div>
        </Card>
      </div>

      {/* Empty State Display */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div
            className={`w-32 h-32 ${currentState.iconBg} rounded-full flex items-center justify-center mx-auto mb-6`}
          >
            {currentState.icon}
          </div>

          <h1 className="text-2xl text-center mb-3">{currentState.title}</h1>
          <p className="text-gray-600 text-center mb-8">
            {currentState.description}
          </p>

          <Button fullWidth onClick={() => {}}>
            {currentState.action}
          </Button>

          {selectedState === "error" && (
            <button className="w-full text-center text-[#6C63FF] mt-3">
              Dəstək komandası ilə əlaqə
            </button>
          )}
        </div>
      </div>

      {/* Additional Info Cards */}
      {selectedState === "insufficient" && (
        <div className="px-6 pb-6">
          <Card variant="outlined">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Mövcud limit</span>
                <span>₼500</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tələb olunan</span>
                <span className="text-red-600">₼1,200</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                <span className="text-gray-600">Çatışmayan</span>
                <span className="text-xl text-red-600">₼700</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {selectedState === "offline" && (
        <div className="px-6 pb-6">
          <Card className="bg-blue-50 border-0">
            <p className="text-sm text-center text-gray-700">
              💡 Bəzi əməliyyatlar internet olmadan da işləyir. Ödəniş tarixçənizə baxmaq üçün internetə qoşulun.
            </p>
          </Card>
        </div>
      )}

      {selectedState === "no-history" && (
        <div className="px-6 pb-6">
          <Card className="bg-blue-50 border-0">
            <div className="text-center">
              <h3 className="mb-2">No payments yet</h3>
              <p className="text-sm text-gray-500 mb-6">
                Scan QR code to make your first purchase
              </p>
              <Button variant="primary" onClick={onAction}>
                Scan QR
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}