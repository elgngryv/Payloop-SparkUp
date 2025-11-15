import { motion } from "motion/react";
import { Loader2 } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = "button",
}: ButtonProps) {
  const baseClasses = "rounded-xl transition-all duration-200 flex items-center justify-center gap-2";
  
  const variantClasses = {
    primary: "bg-[#8B7FE8] text-white active:bg-[#7C6FD9] disabled:bg-gray-300 disabled:text-gray-500",
    secondary: "bg-[#F5F5F5] text-gray-900 active:bg-gray-200 disabled:bg-gray-100 disabled:text-gray-400",
    outline: "border-2 border-[#8B7FE8] text-[#8B7FE8] bg-white active:bg-[#F5F5FF] disabled:border-gray-300 disabled:text-gray-400",
    ghost: "text-[#8B7FE8] active:bg-[#F5F5FF] disabled:text-gray-400",
  };
  
  const sizeClasses = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6",
    lg: "h-14 px-8",
  };
  
  return (
    <motion.button
      type={type}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidth ? "w-full" : ""
      } ${disabled || loading ? "cursor-not-allowed" : "cursor-pointer"}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </motion.button>
  );
}