import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

interface AppointmentOption {
  id: "new" | "ongoing" | "followup";
  title: string;
  description: string;
  icon: string;
}

const options: AppointmentOption[] = [
  {
    id: "new",
    title: "New Health Problem",
    description: "First time visiting for this issue",
    icon: "add-circle",
  },
  {
    id: "ongoing",
    title: "Ongoing Health Issue",
    description: "Continuing treatment or management",
    icon: "refresh-circle",
  },
  {
    id: "followup",
    title: "Follow-Up Visit",
    description: "Checking on previous appointment",
    icon: "checkmark-circle",
  },
];

export default function AppointmentContextScreen() {
  const router = useRouter();
  const colors = useColors();
  const { startNewPreparation } = useAppStore();
  const [selected, setSelected] = useState<"new" | "ongoing" | "followup" | null>(null);

  const handleContinue = () => {
    if (selected) {
      startNewPreparation(selected);
      router.push("/(preparation)/ai-interview" as any);
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center gap-4 px-6 py-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-foreground">Appointment Type</Text>
        </View>

        {/* Question */}
        <View className="px-6 py-4">
          <Text className="text-xl font-semibold text-foreground mb-2">
            What is today's appointment about?
          </Text>
          <Text className="text-sm text-muted">
            This helps us ask the right questions to prepare you
          </Text>
        </View>

        {/* Options */}
        <View className="px-6 py-6 gap-4">
          {options.map((option) => (
            <TouchableOpacity
              key={option.id}
              onPress={() => setSelected(option.id)}
              className={`border-2 rounded-2xl p-6 flex-row items-start gap-4 ${
                selected === option.id
                  ? "border-primary bg-primary/5"
                  : "border-border bg-surface"
              }`}
            >
              <Ionicons
                name={option.icon as any}
                size={32}
                color={selected === option.id ? colors.primary : colors.muted}
              />
              <View className="flex-1">
                <Text className={`text-lg font-semibold ${
                  selected === option.id ? "text-primary" : "text-foreground"
                }`}>
                  {option.title}
                </Text>
                <Text className="text-sm text-muted mt-1">{option.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Continue Button */}
      <View className="px-6 py-6 border-t border-border">
        <TouchableOpacity
          onPress={handleContinue}
          disabled={!selected}
          className={`py-4 rounded-full items-center ${
            selected ? "bg-primary" : "bg-muted/30"
          }`}
        >
          <Text className={`font-semibold text-lg ${
            selected ? "text-white" : "text-muted"
          }`}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
