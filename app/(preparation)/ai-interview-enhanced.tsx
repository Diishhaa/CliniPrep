import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore, ConversationMessage } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState, useRef, useEffect } from "react";
import { ChatBubble } from "@/components/ui/chat-bubble";
import { PremiumButton } from "@/components/ui/premium-button";
import { askMedicalAssistant } from "@/lib/_core/openai-service";

const MAX_QUESTIONS = 7;

export default function AIInterviewEnhancedScreen() {
  const router = useRouter();
  const colors = useColors();
  const { currentPreparation, conversationHistory, addConversationMessage, language } = useAppStore();
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState("");
  const scrollViewRef = useRef<ScrollView>(null);

  // Initialize conversation if empty
  useEffect(() => {
    if (conversationHistory.length === 0) {
      const initialMessage: ConversationMessage = {
        id: `msg_${Date.now()}`,
        role: "assistant",
        content: getInitialQuestion(),
        timestamp: Date.now(),
      };
      addConversationMessage(initialMessage);
    }
  }, []);

  const getInitialQuestion = () => {
    switch (language) {
      case "hi":
        return "आज डॉक्टर के पास जाने का कारण क्या है?";
      case "mr":
        return "आज डॉक्टरांकडे जाण्याचे कारण काय आहे?";
      default:
        return "What brings you to the doctor today? Please describe your main concern.";
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || isLoading) return;

    // Add user message
    const userMessage: ConversationMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: userInput,
      timestamp: Date.now(),
    };
    addConversationMessage(userMessage);
    setUserInput("");
    setError("");
    setIsLoading(true);

    try {
      // Prepare conversation history for API
      const messageHistory = conversationHistory.map((msg) => ({
        role: msg.role as "user" | "assistant" | "system",
        content: msg.content,
      }));

      // Call OpenAI API
      const aiResponse = await askMedicalAssistant(messageHistory, userInput);

      const aiMessage: ConversationMessage = {
        id: `msg_${Date.now() + 1}`,
        role: "assistant",
        content: aiResponse,
        timestamp: Date.now(),
      };
      addConversationMessage(aiMessage);
    } catch (err: any) {
      setError(err.message || "Failed to get response from AI assistant");
      console.error("AI error:", err);
    } finally {
      setIsLoading(false);
    }

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleVoiceInput = async () => {
    if (isRecording) {
      setIsRecording(false);
      // TODO: Stop recording and transcribe with Whisper API
      // For now, simulate voice input
      setUserInput("I have been experiencing headaches for the past week");
    } else {
      setIsRecording(true);
      // TODO: Start recording with expo-audio
    }
  };

  const handleContinue = () => {
    if (conversationHistory.length > 1) {
      router.push("/(preparation)/timeline" as any);
    }
  };

  const questionNumber = Math.ceil(conversationHistory.length / 2);
  const canContinue = questionNumber >= MAX_QUESTIONS;

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      {/* Header with Progress */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-border">
        <View className="flex-1">
          <Text className="text-sm font-semibold text-muted">
            Question {questionNumber} of {MAX_QUESTIONS}
          </Text>
          <View className="w-full bg-border rounded-full h-2 mt-2 overflow-hidden">
            <View
              className="bg-primary rounded-full h-2"
              style={{ width: `${(questionNumber / MAX_QUESTIONS) * 100}%` }}
            />
          </View>
        </View>
        <TouchableOpacity onPress={() => router.back()} className="ml-4 p-2">
          <Ionicons name="close" size={24} color={colors.foreground} />
        </TouchableOpacity>
      </View>

      {/* Chat Area */}
      <ScrollView
        ref={scrollViewRef}
        className="flex-1"
        contentContainerStyle={{ paddingVertical: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {conversationHistory.map((message) => (
          <ChatBubble
            key={message.id}
            role={message.role}
            content={message.content}
            timestamp={message.timestamp}
          />
        ))}

        {isLoading && (
          <View className="flex-row justify-start mb-4 px-4">
            <View className="bg-surface border border-border rounded-3xl rounded-bl-none px-4 py-3">
              <ActivityIndicator color={colors.primary} size="small" />
            </View>
          </View>
        )}

        {error && (
          <View className="mx-4 mb-4 bg-error/10 border border-error rounded-2xl p-4">
            <Text className="text-error text-sm font-semibold">Error</Text>
            <Text className="text-error text-xs mt-1">{error}</Text>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View className="border-t border-border px-6 py-4 gap-3 bg-background">
        {/* Text Input */}
        <View className="flex-row gap-2 items-end">
          <TextInput
            placeholder="Type your response..."
            placeholderTextColor={colors.muted}
            value={userInput}
            onChangeText={setUserInput}
            editable={!isLoading}
            multiline
            maxLength={500}
            className="flex-1 bg-surface border border-border rounded-2xl px-4 py-3 text-foreground"
            style={{ minHeight: 44 }}
          />
          <TouchableOpacity
            onPress={handleSendMessage}
            disabled={!userInput.trim() || isLoading}
            className={`p-3 rounded-full ${
              userInput.trim() && !isLoading ? "bg-primary" : "bg-muted/30"
            }`}
          >
            <Ionicons
              name="send"
              size={20}
              color={userInput.trim() && !isLoading ? "white" : colors.muted}
            />
          </TouchableOpacity>
        </View>

        {/* Voice Input Button */}
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={handleVoiceInput}
            disabled={isLoading}
            className={`flex-1 py-3 rounded-2xl items-center border-2 ${
              isRecording
                ? "border-error bg-error/10"
                : "border-secondary bg-secondary/10"
            }`}
          >
            <View className="flex-row items-center gap-2">
              <Ionicons
                name={isRecording ? "stop-circle" : "mic"}
                size={20}
                color={isRecording ? colors.error : colors.secondary}
              />
              <Text
                className={`font-semibold ${
                  isRecording ? "text-error" : "text-secondary"
                }`}
              >
                {isRecording ? "Stop" : "Voice"}
              </Text>
            </View>
          </TouchableOpacity>

          {canContinue && (
            <TouchableOpacity
              onPress={handleContinue}
              className="flex-1 py-3 rounded-2xl items-center bg-success"
            >
              <View className="flex-row items-center gap-2">
                <Ionicons name="checkmark" size={20} color="white" />
                <Text className="text-white font-semibold">Next</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScreenContainer>
  );
}
