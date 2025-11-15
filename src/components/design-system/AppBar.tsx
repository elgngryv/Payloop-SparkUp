import { ArrowLeft, MoreVertical } from "lucide-react";

interface AppBarProps {
  title?: string;
  onBack?: () => void;
  action?: React.ReactNode;
  transparent?: boolean;
}

export function AppBar({ title, onBack, action, transparent }: AppBarProps) {
  return (
    <div className={`flex items-center justify-between h-14 px-4 ${transparent ? "" : "border-b border-gray-100"}`}>
      <button
        onClick={onBack}
        className="w-10 h-10 flex items-center justify-center rounded-xl active:bg-gray-100 transition-colors"
      >
        {onBack && <ArrowLeft className="w-6 h-6" />}
      </button>
      {title && (
        <h1 className="flex-1 text-center">{title}</h1>
      )}
      <div className="w-10 h-10 flex items-center justify-center">
        {action}
      </div>
    </div>
  );
}
