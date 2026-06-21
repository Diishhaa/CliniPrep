import { View, Text, TextInput, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore, PatientConcern } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

const suggestedConcerns = [
  "Why is this happening?",
  "Do I need tests?",
  "Is this serious?",
  "Treatment options to discuss",
];

export default function ConcernsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { patientConcerns, addPatientConcern, removePatientConcern } = useAppStore();
  const [customInput, setCustomInput] = useState("");

  const handleAddConcern = (text: string) => {
    if (text.trim()) {
      const concern: PatientConcern = {
        id: `concern_${Date.now()}`,
        text: text.trim(),
      };
      addPatientConcern(concern);
      setCustomInput("");
    }
  };

  const handleAddSuggested = (text: string) => {
    if (!patientConcerns.some((c) => c.text === text)) {
      handleAddConcern(text);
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
          <Text className="text-2xl font-bold text-foreground">Your Concerns</Text>
        </View>

        {/* Question */}
        <View className="px-6 py-4">
          <Text className="text-xl font-semibold text-foreground mb-2">
            What would you like your doctor to help you understand?
          </Text>
          <Text className="text-sm text-muted">
            Add your questions and concerns for the doctor
          </Text>
        </View>

        {/* Custom Input */}
        <View className="px-6 py-4 gap-3">
          <View className="flex-row gap-2">
            <TextInput
              placeholder="Type a concern..."
              placeholderTextColor={colors.muted}
              value={customInput}
              onChangeText={setCustomInput}
              className="flex-1 bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              multiline
              maxLength={150}
            />
            <TouchableOpacity
              onPress={() => handleAddConcern(customInput)}
              disabled={!customInput.trim()}
              className={`p-3 rounded-lg ${customInput.trim() ? "bg-primary" : "bg-muted/30"}`}
            >
              <Ionicons
                name="add"
                size={24}
                color={customInput.trim() ? "white" : colors.muted}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Suggested Concerns */}
        <View className="px-6 py-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            Suggested Concerns
          </Text>
          <View className="gap-2">
            {suggestedConcerns.map((concern, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleAddSuggested(concern)}
                disabled={patientConcerns.some((c) => c.text === concern)}
                className={`border-2 rounded-lg px-4 py-3 ${
                  patientConcerns.some((c) => c.text === concern)
                    ? "border-success bg-success/10"
                    : "border-border bg-surface"
                }`}
              >
                <Text className={`text-sm font-semibold ${
                  patientConcerns.some((c) => c.text === concern)
                    ? "text-success"
                    : "text-foreground"
                }`}>
                  {concern}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Selected Concerns */}
        {patientConcerns.length > 0 && (
          <View className="px-6 py-6">
            <Text className="text-sm font-semibold text-muted uppercase mb-3">
              Your Concerns ({patientConcerns.length})
            </Text>
            <FlatList
              data={patientConcerns}
              scrollEnabled={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View className="flex-row items-center justify-between bg-primary/10 border border-primary rounded-lg px-4 py-3 mb-2">
                  <Text className="text-sm font-semibold text-primary flex-1">
                    {item.text}
                  </Text>
                  <TouchableOpacity
                    onPress={() => removePatientConcern(item.id)}
                    className="p-2"
                  >
                    <Ionicons name="close" size={18} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              )}
            />
          </View>
        )}

        {/* Footer Spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Continue Button */}
      <View className="px-6 py-6 border-t border-border">
        <TouchableOpacity
          onPress={() => router.push("/(preparation)/summary" as any)}
          className="bg-primary py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">Generate Summary</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
