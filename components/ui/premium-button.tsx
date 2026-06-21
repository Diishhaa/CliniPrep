import { TouchableOpacity, Text, type TouchableOpacityProps } from "react-native";
import { cn } from "@/lib/utils";
import { useColors } from "@/hooks/use-colors";

interface PremiumButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * Premium button component with multiple variants and sizes
 * Features: rounded-2xl/3xl corners, soft shadows, smooth interactions
 */
export function PremiumButton({
  label,
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  className,
  ...props
}: PremiumButtonProps) {
  const colors = useColors();

  const variantStyles = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    outline: `border-2 border-primary bg-transparent`,
    ghost: "bg-transparent",
  };

  const sizeStyles = {
    sm: "px-4 py-2 rounded-2xl",
    md: "px-6 py-3 rounded-2xl",
    lg: "px-8 py-4 rounded-3xl",
  };

  const textColorStyles = {
    primary: "text-white",
    secondary: "text-white",
    outline: "text-primary",
    ghost: "text-primary",
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      activeOpacity={0.8}
      className={cn(
        "items-center justify-center",
        variantStyles[variant],
        sizeStyles[size],
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      {children ? (
        children
      ) : (
        <Text className={cn("font-bold text-lg", textColorStyles[variant])}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}
