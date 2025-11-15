import { useState } from "react";
import { FlowSelectionScreen } from "./components/screens/FlowSelectionScreen";
import { OnboardingScreen } from "./components/screens/OnboardingScreen";
import { PhoneLoginScreen } from "./components/screens/PhoneLoginScreen";
import { OTPScreen } from "./components/screens/OTPScreen";
import { PermissionsScreen } from "./components/screens/PermissionsScreen";
import { ScoringConsentScreen } from "./components/screens/ScoringConsentScreen";
import { ScoringProgressScreen } from "./components/screens/ScoringProgressScreen";
import { OffersListScreen } from "./components/screens/OffersListScreen";
import { OfferDetailScreen } from "./components/screens/OfferDetailScreen";
import { LimitApprovalScreen } from "./components/screens/LimitApprovalScreen";
import { CheckoutScreen } from "./components/screens/CheckoutScreen";
import { QRScannerScreen } from "./components/screens/QRScannerScreen";
import { InstallmentSelectionScreen } from "./components/screens/InstallmentSelectionScreen";
import { PaymentSuccessScreen } from "./components/screens/PaymentSuccessScreen";
import { HomeScreen } from "./components/screens/HomeScreen";
import { HistoryScreen } from "./components/screens/HistoryScreen";
import { PaymentDetailScreen } from "./components/screens/PaymentDetailScreen";
import { NotificationsSettingsScreen } from "./components/screens/NotificationsSettingsScreen";
import { EmptyStatesScreen } from "./components/screens/EmptyStatesScreen";

// Payloop flow screens
import { ZaraCheckoutScreen } from "./components/payloop/ZaraCheckoutScreen";
import { QRDisplayScreen } from "./components/payloop/QRDisplayScreen";
import { PayloopQRScannerScreen } from "./components/payloop/PayloopQRScannerScreen";
import { InstallmentPlanScreen } from "./components/payloop/InstallmentPlanScreen";
import { OTPVerificationScreen } from "./components/payloop/OTPVerificationScreen";
import { PaymentSuccessPayloopScreen } from "./components/payloop/PaymentSuccessPayloopScreen";
import { POSConfirmationScreen } from "./components/payloop/POSConfirmationScreen";

// AI Insights screens
import { AIOnboardingScreen } from "./components/ai-insights/AIOnboardingScreen";
import { AIInsightsHomeScreen } from "./components/ai-insights/AIInsightsHomeScreen";
import { RecommendationsScreen } from "./components/ai-insights/RecommendationsScreen";
import { SmartAlertsScreen } from "./components/ai-insights/SmartAlertsScreen";
import { SpendingPredictionsScreen } from "./components/ai-insights/SpendingPredictionsScreen";
import { BudgetAssistantScreen } from "./components/ai-insights/BudgetAssistantScreen";
import { SavingsTipsScreen } from "./components/ai-insights/SavingsTipsScreen";

type Screen =
  | "flow-selection"
  | "onboarding"
  | "phone-login"
  | "otp"
  | "permissions"
  | "scoring-consent"
  | "scoring-progress"
  | "offers-list"
  | "offer-detail"
  | "limit-approval"
  | "checkout"
  | "qr-scanner"
  | "installment-selection"
  | "payment-success"
  | "home"
  | "history"
  | "payment-detail"
  | "notifications-settings"
  | "empty-states"
  // Payloop flow
  | "payloop-zara-checkout"
  | "payloop-qr-display"
  | "payloop-qr-scanner"
  | "payloop-installment-plan"
  | "payloop-otp-verification"
  | "payloop-payment-success"
  | "payloop-pos-confirmation"
  // AI Insights flow
  | "ai-onboarding"
  | "ai-insights-home"
  | "ai-recommendations"
  | "ai-alerts"
  | "ai-forecast"
  | "ai-budget-assistant"
  | "ai-savings-tips";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("flow-selection");
  const [qrData, setQrData] = useState<{ merchant: string; amount: number } | null>(null);
  const [installmentPlan, setInstallmentPlan] = useState<{ term: number; monthly: number } | null>(null);
  
  // Payloop transaction data
  const [payloopTransaction, setPayloopTransaction] = useState({
    merchant: "ZARA",
    amount: 89.99,
    installments: 6,
    monthly: 14.99,
  });

  const renderScreen = () => {
    switch (currentScreen) {
      // Payloop flow screens
      case "payloop-zara-checkout":
        return (
          <ZaraCheckoutScreen
            onShowQR={() => setCurrentScreen("payloop-qr-display")}
          />
        );

      case "payloop-qr-display":
        return (
          <QRDisplayScreen
            merchant={payloopTransaction.merchant}
            amount={payloopTransaction.amount}
            onBack={() => setCurrentScreen("payloop-zara-checkout")}
            onQRClick={() => setCurrentScreen("payloop-qr-scanner")}
          />
        );

      case "payloop-qr-scanner":
        return (
          <PayloopQRScannerScreen
            onScanned={() => setCurrentScreen("payloop-installment-plan")}
            onClose={() => setCurrentScreen("payloop-qr-display")}
            onBack={() => setCurrentScreen("payloop-qr-display")}
          />
        );

      case "payloop-installment-plan":
        return (
          <InstallmentPlanScreen
            merchant={payloopTransaction.merchant}
            amount={payloopTransaction.amount}
            onConfirm={() => setCurrentScreen("payloop-otp-verification")}
            onBack={() => setCurrentScreen("payloop-qr-scanner")}
          />
        );

      case "payloop-otp-verification":
        return (
          <OTPVerificationScreen
            onVerify={() => setCurrentScreen("payloop-payment-success")}
            onBack={() => setCurrentScreen("payloop-installment-plan")}
            phoneNumber="+994 XX XXX XX XX"
          />
        );

      case "payloop-payment-success":
        return (
          <PaymentSuccessPayloopScreen
            merchant={payloopTransaction.merchant}
            amount={payloopTransaction.amount}
            installments={payloopTransaction.installments}
            monthly={payloopTransaction.monthly}
            onViewSchedule={() => setCurrentScreen("history")}
            onReturnHome={() => setCurrentScreen("home")}
          />
        );

      case "payloop-pos-confirmation":
        return (
          <POSConfirmationScreen
            merchant={payloopTransaction.merchant}
            amount={payloopTransaction.amount}
            onComplete={() => setCurrentScreen("payloop-zara-checkout")}
          />
        );

      // Original BNPL app screens
      case "onboarding":
        return <OnboardingScreen onComplete={() => setCurrentScreen("phone-login")} onBack={() => setCurrentScreen("flow-selection")} />;

      case "phone-login":
        return (
          <PhoneLoginScreen
            onNext={() => setCurrentScreen("otp")}
            onBack={() => setCurrentScreen("onboarding")}
          />
        );

      case "otp":
        return (
          <OTPScreen
            onNext={() => setCurrentScreen("permissions")}
            onBack={() => setCurrentScreen("phone-login")}
          />
        );

      case "permissions":
        return <PermissionsScreen onComplete={() => setCurrentScreen("scoring-consent")} />;

      case "scoring-consent":
        return (
          <ScoringConsentScreen
            onNext={() => setCurrentScreen("scoring-progress")}
            onBack={() => setCurrentScreen("permissions")}
          />
        );

      case "scoring-progress":
        return <ScoringProgressScreen onComplete={() => setCurrentScreen("offers-list")} />;

      case "offers-list":
        return (
          <OffersListScreen
            onSelectOffer={() => setCurrentScreen("offer-detail")}
            onBack={() => setCurrentScreen("scoring-progress")}
          />
        );

      case "offer-detail":
        return (
          <OfferDetailScreen
            onApprove={() => setCurrentScreen("limit-approval")}
            onBack={() => setCurrentScreen("offers-list")}
          />
        );

      case "limit-approval":
        return <LimitApprovalScreen onNext={() => setCurrentScreen("home")} />;

      case "checkout":
        return (
          <CheckoutScreen
            onScanQR={() => setCurrentScreen("qr-scanner")}
            onManualCode={() => setCurrentScreen("qr-scanner")}
            onBack={() => setCurrentScreen("home")}
          />
        );

      case "qr-scanner":
        return (
          <QRScannerScreen
            onScanned={(data) => {
              setQrData(data);
              setCurrentScreen("installment-selection");
            }}
            onClose={() => setCurrentScreen("checkout")}
          />
        );

      case "installment-selection":
        return qrData ? (
          <InstallmentSelectionScreen
            merchant={qrData.merchant}
            amount={qrData.amount}
            onConfirm={(plan) => {
              setInstallmentPlan(plan);
              setCurrentScreen("payment-success");
            }}
            onBack={() => setCurrentScreen("checkout")}
          />
        ) : null;

      case "payment-success":
        return (
          <PaymentSuccessScreen
            merchant={qrData?.merchant || "Sample Store"}
            amount={qrData?.amount || 150.00}
            term={installmentPlan?.term || 3}
            monthly={installmentPlan?.monthly || 50.00}
            onViewSchedule={() => setCurrentScreen("history")}
            onGoHome={() => setCurrentScreen("home")}
          />
        );

      case "home":
        return (
          <HomeScreen
            onScan={() => setCurrentScreen("checkout")}
            onHistory={() => setCurrentScreen("history")}
            onPaymentDetail={() => setCurrentScreen("payment-detail")}
          />
        );

      case "history":
        return (
          <HistoryScreen
            onBack={() => setCurrentScreen("home")}
            onSelectPayment={() => setCurrentScreen("payment-detail")}
          />
        );

      case "payment-detail":
        return (
          <PaymentDetailScreen
            onBack={() => setCurrentScreen("history")}
            onPayNow={() => setCurrentScreen("payment-success")}
          />
        );

      case "notifications-settings":
        return <NotificationsSettingsScreen onBack={() => setCurrentScreen("home")} />;

      case "empty-states":
        return <EmptyStatesScreen 
          onBack={() => setCurrentScreen("home")}
          onAction={() => setCurrentScreen("checkout")}
        />;

      // AI Insights flow screens
      case "ai-onboarding":
        return <AIOnboardingScreen onComplete={() => setCurrentScreen("ai-insights-home")} />;

      case "ai-insights-home":
        return (
          <AIInsightsHomeScreen
            onViewRecommendations={() => setCurrentScreen("ai-recommendations")}
            onViewAlerts={() => setCurrentScreen("ai-alerts")}
            onViewForecast={() => setCurrentScreen("ai-forecast")}
          />
        );

      case "ai-recommendations":
        return (
          <RecommendationsScreen
            onBack={() => setCurrentScreen("ai-insights-home")}
          />
        );

      case "ai-alerts":
        return (
          <SmartAlertsScreen
            onBack={() => setCurrentScreen("ai-insights-home")}
          />
        );

      case "ai-forecast":
        return (
          <SpendingPredictionsScreen
            onBack={() => setCurrentScreen("ai-insights-home")}
          />
        );

      case "ai-budget-assistant":
        return (
          <BudgetAssistantScreen
            onBack={() => setCurrentScreen("ai-insights-home")}
          />
        );

      case "ai-savings-tips":
        return (
          <SavingsTipsScreen
            onBack={() => setCurrentScreen("ai-insights-home")}
          />
        );

      default:
        return <FlowSelectionScreen
          onSelectPayloop={() => setCurrentScreen("payloop-zara-checkout")}
          onSelectBNPL={() => setCurrentScreen("onboarding")}
          onSelectAIInsights={() => setCurrentScreen("ai-onboarding")}
        />;
    }
  };

  return (
    <div className="relative w-full h-screen bg-gray-100 flex items-center justify-center">
      {/* Mobile Frame Container */}
      <div className="relative w-[360px] h-[800px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-white z-50 flex items-center justify-between px-6 text-xs">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-3 border border-gray-800 rounded-sm relative">
              <div className="absolute inset-0.5 bg-gray-800 rounded-sm" />
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div className="h-full pt-8">{renderScreen()}</div>
      </div>

      {/* Frame Labels (Outside the phone) */}
      <div className="absolute -left-48 top-1/2 -translate-y-1/2 text-sm text-gray-600 space-y-2">
        <p className="font-mono">📱 360×800px</p>
        <p>BNPL Mobile App</p>
        <p className="text-xs opacity-75">iOS & Android</p>
      </div>

      {/* Navigation Controls (Outside the phone) */}
      <div className="absolute -right-48 top-1/2 -translate-y-1/2 space-y-4">
        {/* Payloop Flow */}
        <div>
          <p className="text-xs text-gray-500 mb-2">Payloop Flow</p>
          <div className="grid grid-cols-4 gap-2">
            <button onClick={() => setCurrentScreen("flow-selection")} className="px-3 py-2 bg-green-600 text-white rounded text-xs hover:bg-green-700">00</button>
            <button onClick={() => setCurrentScreen("payloop-zara-checkout")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P1</button>
            <button onClick={() => setCurrentScreen("payloop-qr-display")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P2</button>
            <button onClick={() => setCurrentScreen("payloop-qr-scanner")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P3</button>
            <button onClick={() => setCurrentScreen("payloop-installment-plan")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P4</button>
            <button onClick={() => setCurrentScreen("payloop-otp-verification")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P5</button>
            <button onClick={() => setCurrentScreen("payloop-payment-success")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P6</button>
            <button onClick={() => setCurrentScreen("payloop-pos-confirmation")} className="px-3 py-2 bg-purple-600 text-white rounded text-xs hover:bg-purple-700">P7</button>
          </div>
        </div>

        {/* BNPL App Flow */}
        <div>
          <p className="text-xs text-gray-500 mb-2">BNPL App</p>
          <div className="grid grid-cols-4 gap-2">
            <button onClick={() => setCurrentScreen("onboarding")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">01</button>
            <button onClick={() => setCurrentScreen("phone-login")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">02</button>
            <button onClick={() => setCurrentScreen("otp")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">03</button>
            <button onClick={() => setCurrentScreen("offers-list")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">04</button>
            <button onClick={() => setCurrentScreen("offer-detail")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">05</button>
            <button onClick={() => setCurrentScreen("limit-approval")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">06</button>
            <button onClick={() => setCurrentScreen("checkout")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">07</button>
            <button onClick={() => setCurrentScreen("qr-scanner")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">08</button>
            <button onClick={() => setCurrentScreen("payment-success")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">09</button>
            <button onClick={() => setCurrentScreen("home")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">10</button>
            <button onClick={() => setCurrentScreen("history")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">11</button>
            <button onClick={() => setCurrentScreen("payment-detail")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">12</button>
            <button onClick={() => setCurrentScreen("notifications-settings")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">13</button>
            <button onClick={() => setCurrentScreen("empty-states")} className="px-3 py-2 bg-gray-700 text-white rounded text-xs hover:bg-gray-800">14</button>
          </div>
        </div>

        {/* AI Insights Flow */}
        <div>
          <p className="text-xs text-gray-500 mb-2">AI Insights Flow</p>
          <div className="grid grid-cols-4 gap-2">
            <button onClick={() => setCurrentScreen("ai-onboarding")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI1</button>
            <button onClick={() => setCurrentScreen("ai-insights-home")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI2</button>
            <button onClick={() => setCurrentScreen("ai-recommendations")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI3</button>
            <button onClick={() => setCurrentScreen("ai-alerts")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI4</button>
            <button onClick={() => setCurrentScreen("ai-forecast")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI5</button>
            <button onClick={() => setCurrentScreen("ai-budget-assistant")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI6</button>
            <button onClick={() => setCurrentScreen("ai-savings-tips")} className="px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700">AI7</button>
          </div>
        </div>
      </div>
    </div>
  );
}