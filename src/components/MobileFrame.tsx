import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
  className?: string;
}

export function MobileFrame({ children, className = "" }: MobileFrameProps) {
  return (
    <div className={`w-[360px] h-[800px] bg-background flex flex-col overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
