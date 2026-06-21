import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface PremiumCardProps extends ViewProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "default" | "elevated" | "outlined";
}

/**
 * Premium card component with soft shadows and rounded corners
 * Used for forms, chat bubbles, settings, and content containers
 */
export function PremiumCard({
  className,
  children,
  variant = "default",
  ...props
}: PremiumCardProps) {
  const variantStyles = {
    default: "bg-surface border border-border rounded-3xl p-6 shadow-lg",
    elevated: "bg-surface border border-border rounded-3xl p-6 shadow-xl",
    outlined: "bg-transparent border-2 border-border rounded-3xl p-6",
  };

  return (
    <View
      className={cn(variantStyles[variant], className)}
      {...props}
    >
      {children}
    </View>
  );
}
