import { useState } from "react";
import { AppBar } from "../design-system/AppBar";
import { Card } from "../design-system/Card";
import { Bell, Mail, Calendar, CreditCard } from "lucide-react";

interface NotificationsSettingsScreenProps {
  onBack: () => void;
}

export function NotificationsSettingsScreen({ onBack }: NotificationsSettingsScreenProps) {
  const [settings, setSettings] = useState({
    pushEnabled: true,
    emailEnabled: true,
    paymentReminders: true,
    promotions: false,
    reminderDays: 3,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof settings],
    }));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <AppBar onBack={onBack} title="Notification settings" />

      <div className="flex-1 px-4 py-4 overflow-auto">
        {/* Push Notifications */}
        <Card variant="outlined" className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F5F5FF] rounded-xl flex items-center justify-center">
                <Bell className="w-6 h-6 text-[#6C63FF]" />
              </div>
              <div>
                <h3 className="mb-0.5">Push notifications</h3>
                <p className="text-sm text-gray-600">Notifications on phone</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.pushEnabled}
                onChange={() => toggleSetting("pushEnabled")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6C63FF]"></div>
            </label>
          </div>
        </Card>

        {/* Email Notifications */}
        <Card variant="outlined" className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="mb-0.5">Email notifications</h3>
                <p className="text-sm text-gray-600">Via email</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailEnabled}
                onChange={() => toggleSetting("emailEnabled")}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6C63FF]"></div>
            </label>
          </div>
        </Card>

        {/* Notification Types */}
        <div className="mb-4">
          <h3 className="mb-3 px-1">Notification types</h3>
          
          <Card variant="outlined" className="mb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="mb-0.5">Payment reminders</p>
                  <p className="text-sm text-gray-600">About upcoming payments</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.paymentReminders}
                  onChange={() => toggleSetting("paymentReminders")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6C63FF]"></div>
              </label>
            </div>
          </Card>

          <Card variant="outlined">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-green-600" />
                <div>
                  <p className="mb-0.5">Promotions</p>
                  <p className="text-sm text-gray-600">Special offers and discounts</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.promotions}
                  onChange={() => toggleSetting("promotions")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6C63FF]"></div>
              </label>
            </div>
          </Card>
        </div>

        {/* Reminder Timing */}
        <Card variant="outlined">
          <h3 className="mb-3">Reminder timing</h3>
          <p className="text-sm text-gray-600 mb-4">
            How many days before payment date do you want to be reminded?
          </p>
          
          <div className="grid grid-cols-4 gap-2">
            {[1, 3, 5, 7].map((days) => (
              <button
                key={days}
                onClick={() => setSettings((prev) => ({ ...prev, reminderDays: days }))}
                className={`h-12 rounded-xl border-2 transition-all ${
                  settings.reminderDays === days
                    ? "border-[#6C63FF] bg-[#F5F5FF] text-[#6C63FF]"
                    : "border-gray-200 text-gray-700"
                }`}
              >
                {days} days
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="px-4 py-4 bg-white border-t border-gray-100">
        <p className="text-sm text-center text-gray-600">
          💡 Notifications help you make payments on time
        </p>
      </div>
    </div>
  );
}