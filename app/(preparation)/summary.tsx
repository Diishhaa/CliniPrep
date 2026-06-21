import { View, Text, TouchableOpacity, ScrollView, Share, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function SummaryScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams();
  const { currentPreparation, recentPreparations, savePreparation, setSummary } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const preparation = currentPreparation || recentPreparations.find((p) => p.id === id);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      // TODO: Call OpenAI API to generate medical summary
      const mockSummary = `Patient reported experiencing symptoms as described in the conversation. Timeline shows progression from initial symptom to current state. Patient expressed concerns about the condition and treatment options. This summary is prepared for discussion with healthcare provider.`;
      setSummary(mockSummary);
      savePreparation();
    } catch (error) {
      console.error("Error generating summary:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = async () => {
    setIsExporting(true);
    try {
      // TODO: Implement PDF generation using react-native-pdf-lib
      alert("PDF download feature coming soon");
    } catch (error) {
      console.error("Error downloading PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSharePDF = async () => {
    try {
      // TODO: Generate PDF and share via system share sheet
      await Share.share({
        message: "Check out my doctor appointment summary from CliniPrep",
        title: "Doctor Appointment Summary",
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const handleStartNew = () => {
    router.replace("/(tabs)" as any);
  };

  if (!preparation) {
    return (
      <ScreenContainer containerClassName="bg-background" className="flex-1 items-center justify-center">
        <Text className="text-lg font-semibold text-foreground">Summary not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 bg-primary px-6 py-3 rounded-full"
        >
          <Text className="text-white font-semibold">Go Back</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center gap-4 px-6 py-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-foreground">Doctor Summary</Text>
        </View>

        {/* Summary Sections */}
        <View className="px-6 py-6 gap-6">
          {/* Chief Complaint */}
          <View className="bg-surface border border-border rounded-xl p-4">
            <Text className="text-sm font-semibold text-muted uppercase mb-2">Chief Complaint</Text>
            <Text className="text-base text-foreground leading-relaxed">
              {preparation.conversationHistory[1]?.content || "Patient reported health concerns"}
            </Text>
          </View>

          {/* Timeline */}
          {preparation.timelineEvents.length > 0 && (
            <View className="bg-surface border border-border rounded-xl p-4">
              <Text className="text-sm font-semibold text-muted uppercase mb-3">Symptom Timeline</Text>
              {preparation.timelineEvents.map((event, index) => (
                <View key={event.id} className={`flex-row gap-3 ${index !== preparation.timelineEvents.length - 1 ? "mb-3 pb-3 border-b border-border" : ""}`}>
                  <Text className="text-sm font-semibold text-secondary">{event.date}</Text>
                  <View className="flex-1">
                    <Text className="text-sm text-foreground">{event.symptom}</Text>
                    <Text className="text-xs text-muted capitalize mt-1">{event.severity}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Current Symptoms */}
          <View className="bg-surface border border-border rounded-xl p-4">
            <Text className="text-sm font-semibold text-muted uppercase mb-2">Current Status</Text>
            <Text className="text-base text-foreground leading-relaxed">
              Patient described current symptoms and their impact on daily activities.
            </Text>
          </View>

          {/* Patient Concerns */}
          {preparation.patientConcerns.length > 0 && (
            <View className="bg-surface border border-border rounded-xl p-4">
              <Text className="text-sm font-semibold text-muted uppercase mb-3">Patient Concerns</Text>
              {preparation.patientConcerns.map((concern, index) => (
                <View key={concern.id} className={`flex-row gap-2 ${index !== preparation.patientConcerns.length - 1 ? "mb-2 pb-2 border-b border-border" : ""}`}>
                  <Text className="text-primary">•</Text>
                  <Text className="text-sm text-foreground flex-1">{concern.text}</Text>
                </View>
              ))}
            </View>
          )}

          {/* AI Summary */}
          {preparation.summary && (
            <View className="bg-primary/10 border border-primary rounded-xl p-4">
              <Text className="text-sm font-semibold text-primary uppercase mb-2">Summary</Text>
              <Text className="text-base text-foreground leading-relaxed">
                {preparation.summary}
              </Text>
            </View>
          )}

          {/* Generate Summary Button */}
          {!preparation.summary && (
            <TouchableOpacity
              onPress={handleGenerateSummary}
              disabled={isGenerating}
              className="bg-secondary py-4 rounded-full items-center"
            >
              {isGenerating ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-semibold text-lg">Generate AI Summary</Text>
              )}
            </TouchableOpacity>
          )}

          {/* Footer Spacing */}
          <View className="h-4" />
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View className="px-6 py-6 border-t border-border gap-3">
        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={handleDownloadPDF}
            disabled={isExporting}
            className="flex-1 bg-primary py-4 rounded-full items-center"
          >
            {isExporting ? (
              <ActivityIndicator color="white" />
            ) : (
              <View className="flex-row items-center gap-2">
                <Ionicons name="download" size={20} color="white" />
                <Text className="text-white font-semibold">Download PDF</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSharePDF}
            className="flex-1 bg-secondary py-4 rounded-full items-center"
          >
            <View className="flex-row items-center gap-2">
              <Ionicons name="share-social" size={20} color="white" />
              <Text className="text-white font-semibold">Share</Text>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleStartNew}
          className="bg-surface border border-border py-4 rounded-full items-center"
        >
          <Text className="text-foreground font-semibold text-lg">Start New Preparation</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
