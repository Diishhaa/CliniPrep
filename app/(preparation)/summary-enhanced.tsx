import { View, Text, TouchableOpacity, ScrollView, Share, ActivityIndicator } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { PremiumCard } from "@/components/ui/premium-card";
import { PremiumButton } from "@/components/ui/premium-button";
import { useState } from "react";
import { generateDoctorSummaryPDF, sharePDF, downloadPDF } from "@/lib/_core/pdf-service";
import { generateDoctorSummary } from "@/lib/_core/openai-service";

export default function SummaryEnhancedScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams();
  const { currentPreparation, recentPreparations, setSummary, user } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  const preparation = currentPreparation || recentPreparations.find((p) => p.id === id);

  const handleGenerateSummary = async () => {
    if (!preparation) return;

    setIsGenerating(true);
    setError("");

    try {
      // Prepare conversation text
      const conversationText = preparation.conversationHistory
        .map((msg) => `${msg.role === "user" ? "Patient" : "Assistant"}: ${msg.content}`)
        .join("\n\n");

      // Prepare timeline text
      const timelineText = preparation.timelineEvents
        .map((event) => `${event.date}: ${event.symptom} (${event.severity})`)
        .join("\n");

      // Generate summary using OpenAI
      const summary = await generateDoctorSummary(
        preparation.conversationHistory[1]?.content || "Patient reported health concerns",
        conversationText,
        timelineText,
        preparation.patientConcerns.map((c) => c.text)
      );

      setSummary(summary);
    } catch (err: any) {
      setError(err.message || "Failed to generate summary");
      console.error("Summary generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!preparation) return;

    setIsExporting(true);
    setError("");

    try {
      const pdfPath = await generateDoctorSummaryPDF(preparation, user?.email);
      await downloadPDF(pdfPath);
    } catch (err: any) {
      setError(err.message || "Failed to export PDF");
      console.error("PDF export error:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSharePDF = async () => {
    if (!preparation) return;

    setIsExporting(true);
    setError("");

    try {
      const pdfPath = await generateDoctorSummaryPDF(preparation, user?.email);
      await sharePDF(pdfPath);
    } catch (err: any) {
      setError(err.message || "Failed to share PDF");
      console.error("PDF share error:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleStartNew = () => {
    router.replace("/(tabs)" as any);
  };

  if (!preparation) {
    return (
      <ScreenContainer containerClassName="bg-background" className="flex-1 items-center justify-center">
        <Text className="text-lg font-semibold text-foreground">Summary not found</Text>
        <PremiumButton
          label="Go Back"
          variant="primary"
          size="md"
          onPress={() => router.back()}
          className="mt-6"
        />
      </ScreenContainer>
    );
  }

  const appointmentTypeLabel = {
    new: "New Health Problem",
    ongoing: "Ongoing Health Issue",
    followup: "Follow-Up Visit",
  }[preparation.appointmentType];

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="flex-row items-center gap-4 px-6 py-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-foreground">Doctor Summary</Text>
        </View>

        {/* Error Message */}
        {error && (
          <View className="mx-6 mb-4 bg-error/10 border border-error rounded-2xl p-4">
            <Text className="text-error text-sm font-semibold">Error</Text>
            <Text className="text-error text-xs mt-1">{error}</Text>
          </View>
        )}

        {/* Summary Sections */}
        <View className="px-6 gap-4">
          {/* Appointment Type Badge */}
          <View className="flex-row gap-2">
            <View className="bg-primary/10 border border-primary rounded-full px-4 py-2">
              <Text className="text-primary font-semibold text-sm">{appointmentTypeLabel}</Text>
            </View>
          </View>

          {/* Chief Complaint */}
          <PremiumCard variant="elevated">
            <Text className="text-sm font-semibold text-muted uppercase mb-2">Chief Complaint</Text>
            <Text className="text-base text-foreground leading-relaxed">
              {preparation.conversationHistory[1]?.content || "Patient reported health concerns"}
            </Text>
          </PremiumCard>

          {/* Timeline */}
          {preparation.timelineEvents.length > 0 && (
            <PremiumCard variant="elevated">
              <Text className="text-sm font-semibold text-muted uppercase mb-3">Symptom Timeline</Text>
              {preparation.timelineEvents.map((event, index) => (
                <View
                  key={event.id}
                  className={`flex-row gap-3 ${
                    index !== preparation.timelineEvents.length - 1
                      ? "mb-3 pb-3 border-b border-border"
                      : ""
                  }`}
                >
                  <View className="pt-1">
                    <View className="w-3 h-3 rounded-full bg-secondary" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-foreground">{event.symptom}</Text>
                    <Text className="text-xs text-muted mt-1">
                      {event.date} •{" "}
                      <Text
                        className={`font-semibold ${
                          event.severity === "mild"
                            ? "text-success"
                            : event.severity === "moderate"
                              ? "text-warning"
                              : "text-error"
                        }`}
                      >
                        {event.severity}
                      </Text>
                    </Text>
                  </View>
                </View>
              ))}
            </PremiumCard>
          )}

          {/* Patient Concerns */}
          {preparation.patientConcerns.length > 0 && (
            <PremiumCard variant="elevated">
              <Text className="text-sm font-semibold text-muted uppercase mb-3">
                Patient Questions
              </Text>
              {preparation.patientConcerns.map((concern, index) => (
                <View
                  key={concern.id}
                  className={`flex-row gap-2 ${
                    index !== preparation.patientConcerns.length - 1 ? "mb-2 pb-2 border-b border-border" : ""
                  }`}
                >
                  <Text className="text-primary font-bold">•</Text>
                  <Text className="text-sm text-foreground flex-1">{concern.text}</Text>
                </View>
              ))}
            </PremiumCard>
          )}

          {/* AI Summary */}
          {preparation.summary && (
            <PremiumCard variant="elevated" className="bg-primary/5 border-primary">
              <Text className="text-sm font-semibold text-primary uppercase mb-2">AI Summary</Text>
              <Text className="text-base text-foreground leading-relaxed">{preparation.summary}</Text>
            </PremiumCard>
          )}

          {/* Generate Summary Button */}
          {!preparation.summary && (
            <PremiumButton
              label={isGenerating ? "Generating..." : "Generate AI Summary"}
              variant="secondary"
              size="lg"
              disabled={isGenerating}
              onPress={handleGenerateSummary}
            />
          )}

          {/* Disclaimer */}
          <PremiumCard className="bg-warning/10 border-warning">
            <View className="flex-row gap-2">
              <Ionicons name="warning" size={20} color={colors.warning} />
              <View className="flex-1">
                <Text className="text-sm font-semibold text-warning mb-1">Important Disclaimer</Text>
                <Text className="text-xs text-warning/80 leading-relaxed">
                  This summary is generated by an AI assistant and is NOT a medical diagnosis. Please discuss all findings with your healthcare provider.
                </Text>
              </View>
            </View>
          </PremiumCard>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View className="px-6 py-4 border-t border-border gap-3 bg-background">
        <View className="flex-row gap-3">
          <PremiumButton
            label={isExporting ? "Exporting..." : "Download"}
            variant="primary"
            size="md"
            disabled={isExporting}
            onPress={handleExportPDF}
            className="flex-1"
          />

          <PremiumButton
            label="Share"
            variant="secondary"
            size="md"
            disabled={isExporting}
            onPress={handleSharePDF}
            className="flex-1"
          />
        </View>

        <PremiumButton
          label="Start New"
          variant="outline"
          size="lg"
          onPress={handleStartNew}
        />
      </View>
    </ScreenContainer>
  );
}
