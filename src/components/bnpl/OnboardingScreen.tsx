import { useState } from "react";
import { MobileFrame } from "../MobileFrame";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { Fingerprint, Bell, Camera } from "lucide-react";
import { Card } from "../ui/card";

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState<"phone" | "otp" | "biometric" | "permissions">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePhoneSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
    }, 1000);
  };

  const handleOtpComplete = (value: string) => {
    setOtp(value);
    if (value.length === 6) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep("biometric");
      }, 1000);
    }
  };

  const handleBiometric = () => {
    setTimeout(() => {
      setStep("permissions");
    }, 500);
  };

  const handlePermissions = () => {
    onComplete();
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col p-6">
        {step === "phone" && (
          <>
            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-8">
                <h1 className="mb-2">Xoş gəlmisiniz</h1>
                <p className="text-muted-foreground">
                  Davam etmək üçün telefon nömrənizi daxil edin
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm">Telefon nömrəsi</label>
                  <Input
                    type="tel"
                    placeholder="+994 XX XXX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>
            </div>

            <Button 
              className="w-full h-12" 
              onClick={handlePhoneSubmit}
              disabled={phone.length < 10 || isLoading}
            >
              {isLoading ? "Göndərilir..." : "Davam et"}
            </Button>
          </>
        )}

        {step === "otp" && (
          <>
            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-8">
                <h1 className="mb-2">Kodu daxil edin</h1>
                <p className="text-muted-foreground">
                  {phone} nömrəsinə göndərilən 6 rəqəmli kodu daxil edin
                </p>
              </div>

              <div className="flex justify-center mb-6">
                <InputOTP maxLength={6} value={otp} onChange={handleOtpComplete}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button variant="ghost" className="text-primary">
                Kodu yenidən göndər
              </Button>
            </div>
          </>
        )}

        {step === "biometric" && (
          <>
            <div className="flex-1 flex flex-col justify-center items-center text-center">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Fingerprint className="w-12 h-12 text-primary" />
              </div>
              
              <h2 className="mb-2">Biometrik giriş</h2>
              <p className="text-muted-foreground mb-8">
                Tez və təhlükəsiz giriş üçün barmaq izi və ya üz tanıma aktivləşdirin
              </p>

              <Button className="w-full h-12 mb-3" onClick={handleBiometric}>
                Aktivləşdir
              </Button>
              <Button variant="ghost" onClick={() => setStep("permissions")}>
                Ötür
              </Button>
            </div>
          </>
        )}

        {step === "permissions" && (
          <>
            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-8">
                <h1 className="mb-2">İcazələr</h1>
                <p className="text-muted-foreground">
                  Tətbiqin düzgün işləməsi üçün aşağıdaki icazələrə ehtiyac var
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <Card className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Camera className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="mb-1">Kamera</h4>
                      <p className="text-sm text-muted-foreground">
                        QR kod skan etmək üçün
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="mb-1">Bildirişlər</h4>
                      <p className="text-sm text-muted-foreground">
                        Ödəniş xatırlatmaları üçün
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <Button className="w-full h-12" onClick={handlePermissions}>
              İcazə ver
            </Button>
          </>
        )}
      </div>
    </MobileFrame>
  );
}
