import { Button } from "../design-system/Button";
import { Card } from "../design-system/Card";
import { Camera, Bell, Check } from "lucide-react";
import { useState } from "react";

interface PermissionsScreenProps {
  onComplete: () => void;
}

export function PermissionsScreen({ onComplete }: PermissionsScreenProps) {
  const [cameraGranted, setCameraGranted] = useState(false);
  const [notificationsGranted, setNotificationsGranted] = useState(false);

  const permissions = [
    {
      icon: <Camera className="w-8 h-8 text-[#6C63FF]" />,
      title: "Camera",
      description: "To scan QR codes",
      granted: cameraGranted,
      onGrant: () => setCameraGranted(true),
    },
    {
      icon: <Bell className="w-8 h-8 text-[#6C63FF]" />,
      title: "Notifications",
      description: "For payment reminders",
      granted: notificationsGranted,
      onGrant: () => setNotificationsGranted(true),
    },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 px-6 py-8">
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-[#F5F5FF] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8 text-[#6C63FF]" />
          </div>
          <h1 className="text-2xl mb-2">Permissions</h1>
          <p className="text-gray-600">
            The following permissions are needed for a better experience
          </p>
        </div>

        <div className="space-y-3">
          {permissions.map((permission, index) => (
            <Card key={index} variant="outlined">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#F5F5FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  {permission.icon}
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">{permission.title}</h3>
                  <p className="text-sm text-gray-600">{permission.description}</p>
                </div>
                {permission.granted ? (
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                ) : (
                  <Button size="sm" onClick={permission.onGrant}>
                    Allow
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="px-6 pb-8">
        <Button fullWidth onClick={onComplete}>
          Continue
        </Button>
        <button className="w-full text-center text-gray-500 text-sm mt-3">
          Skip for now
        </button>
      </div>
    </div>
  );
}

function ShieldCheck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2L4 6V12C4 16.4183 7.58172 20 12 22C16.4183 20 20 16.4183 20 12V6L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}