import { motion } from "motion/react";

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "default" | "outlined" | "elevated";
}

export function Card({ children, onClick, className = "", variant = "default" }: CardProps) {
  const variantClasses = {
    default: "bg-white",
    outlined: "bg-white border-2 border-gray-100",
    elevated: "bg-white shadow-lg",
  };

  return (
    <motion.div
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`${variantClasses[variant]} rounded-2xl p-4 ${
        onClick ? "cursor-pointer active:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
