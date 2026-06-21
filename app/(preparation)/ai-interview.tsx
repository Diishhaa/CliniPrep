import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore, ConversationMessage } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState, useRef, useEffect } from "react";

export default function AIInterviewScreen() {
  const router = useRouter();
  const colors = useColors();
  const { currentPreparation, conversationHistory, addConversationMessage } = useAppStore();
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Initialize conversation if empty
  useEffect(() => {
    if (conversationHistory.length === 0) {
      const initialMessage: ConversationMessage = {
        id: `msg_${Date.now()}`,
        role: "assistant",
        content: "What brings you to the doctor today?",
        timestamp: Date.now(),
      };
      addConversationMessage(initialMessage);
    }
  }, []);

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    // Add user message
    const userMessage: ConversationMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: userInput,
      timestamp: Date.now(),
    };
    addConversationMessage(userMessage);
    setUserInput("");
    setIsLoading(true);

    try {
      // TODO: Call OpenAI API to generate AI response
      // For now, simulate response
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const aiMessage: ConversationMessage = {
        id: `msg_${Date.now() + 1}`,
        role: "assistant",
        content: "Thank you for sharing that. Can you tell me when these symptoms started?",
        timestamp: Date.now(),
      };
      addConversationMessage(aiMessage);
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleVoiceInput = async () => {
    setIsRecording(!isRecording);
    if (isRecording) {
      // TODO: Stop recording and transcribe with Whisper API
      // For now, simulate voice input
      setUserInput("I have been experiencing headaches for the past week");
    } else {
      // TODO: Start recording with expo-audio
    }
  };

  const handleContinue = () => {
    if (conversationHistory.length > 1) {
      router.push("/(preparation)/timeline" as any);
    }
  };

  const MessageBubble = ({ message }: { message: ConversationMessage }) => {
    const isUser = message.role === "user";

    return (
      <View
        className={`flex-row ${isUser ? "justify-end" : "justify-start"} mb-4 px-4`}
      >
        <View
          className={`max-w-xs px-4 py-3 rounded-2xl ${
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
            {message.content}
          </Text>
        </View>
      </View>
    );
  };

  const questionNumber = Math.ceil(conversationHistory.length / 2);
  const maxQuestions = 7;

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-border">
        <View className="flex-1">
          <Text className="text-sm text-muted">Question {questionNumber} of {maxQuestions}</Text>
          <View className="w-full bg-border rounded-full h-1 mt-2">
            <View
              className="bg-primary rounded-full h-1"
              style={{ width: `${(questionNumber / maxQuestions) * 100}%` }}
            />
          </View>
        </View>
        <TouchableOpacity onPress={() => router.back()} className="ml-4">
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
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <View className="flex-row justify-start mb-4 px-4">
            <View className="bg-surface border border-border rounded-2xl rounded-bl-none px-4 py-3">
              <ActivityIndicator color={colors.primary} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View className="border-t border-border px-4 py-4 gap-3">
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
            className={`flex-1 py-3 rounded-full items-center border-2 ${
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
                {isRecording ? "Stop Recording" : "Use Voice"}
              </Text>
            </View>
          </TouchableOpacity>

          {questionNumber >= maxQuestions && (
            <TouchableOpacity
              onPress={handleContinue}
              className="flex-1 py-3 rounded-full items-center bg-success"
            >
              <Text className="text-white font-semibold">Next</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScreenContainer>
  );
}
