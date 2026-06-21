import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: number;
}

/**
 * Chat bubble component for AI interview conversation
 * User bubbles: healthcare blue background, white text, right-aligned
 * Assistant bubbles: surface background, dark text, left-aligned
 */
export function ChatBubble({ role, content, timestamp }: ChatBubbleProps) {
  const colors = useColors();
  const isUser = role === "user";

  const formatTime = (ts: number) => {
    const date = new Date(ts);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View
      className={`flex-row mb-4 ${isUser ? "justify-end" : "justify-start"} px-4`}
    >
      <View
        className={`max-w-xs px-4 py-3 rounded-3xl ${
          isUser
            ? "bg-primary rounded-br-none"
            : "bg-surface border border-border rounded-bl-none"
        }`}
      >
        <Text
          className={`text-base leading-relaxed ${
            isUser ? "text-white" : "text-foreground"
          }`}
        >
          {content}
        </Text>
        {timestamp && (
          <Text
            className={`text-xs mt-2 ${
              isUser ? "text-white/70" : "text-muted"
            }`}
          >
            {formatTime(timestamp)}
          </Text>
        )}
      </View>
    </View>
  );
}
