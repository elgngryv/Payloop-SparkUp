import { ArrowLeft, X, Menu } from "lucide-react";
import { Button } from "./ui/button";

interface AppBarProps {
  title?: string;
  onBack?: () => void;
  onClose?: () => void;
  onMenu?: () => void;
  right?: React.ReactNode;
}

export function AppBar({ title, onBack, onClose, onMenu, right }: AppBarProps) {
  return (
    <div className="flex items-center justify-between h-14 px-4 border-b border-border">
      <div className="flex items-center gap-2">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        {onMenu && (
          <Button variant="ghost" size="icon" onClick={onMenu} className="h-8 w-8">
            <Menu className="h-5 w-5" />
          </Button>
        )}
        {title && <span className="ml-2">{title}</span>}
      </div>
      <div>
        {right}
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
