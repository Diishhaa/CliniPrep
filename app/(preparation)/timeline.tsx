import { View, Text, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore, TimelineEvent } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function TimelineScreen() {
  const router = useRouter();
  const colors = useColors();
  const { timelineEvents, updateTimelineEvent, removeTimelineEvent } = useAppStore();
  const [editingId, setEditingId] = useState<string | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild":
        return colors.success;
      case "moderate":
        return colors.warning;
      case "severe":
        return colors.error;
      default:
        return colors.secondary;
    }
  };

  const TimelineNode = ({ event, index }: { event: TimelineEvent; index: number }) => {
    const isLast = index === timelineEvents.length - 1;

    return (
      <View className="flex-row mb-6">
        {/* Timeline Line */}
        <View className="items-center mr-4">
          <View
            className="w-4 h-4 rounded-full border-2"
            style={{
              borderColor: getSeverityColor(event.severity),
              backgroundColor: getSeverityColor(event.severity),
            }}
          />
          {!isLast && (
            <View
              className="w-1 flex-1 mt-2"
              style={{ backgroundColor: colors.border, minHeight: 60 }}
            />
          )}
        </View>

        {/* Event Content */}
        <View className="flex-1 bg-surface border border-border rounded-xl p-4">
          <View className="flex-row items-start justify-between mb-2">
            <View className="flex-1">
              <Text className="text-sm font-semibold text-muted">{event.date}</Text>
              <Text className="text-base font-semibold text-foreground mt-1">
                {event.symptom}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => removeTimelineEvent(event.id)}
              className="p-2"
            >
              <Ionicons name="close-circle" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center gap-2">
            <View
              className="px-3 py-1 rounded-full"
              style={{ backgroundColor: `${getSeverityColor(event.severity)}20` }}
            >
              <Text
                className="text-xs font-semibold capitalize"
                style={{ color: getSeverityColor(event.severity) }}
              >
                {event.severity}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center gap-4 px-6 py-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-foreground">Symptom Timeline</Text>
        </View>

        {/* Timeline */}
        <View className="px-6 py-6">
          {timelineEvents.length > 0 ? (
            <FlatList
              data={timelineEvents}
              scrollEnabled={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <TimelineNode event={item} index={index} />
              )}
            />
          ) : (
            <View className="items-center py-12">
              <Ionicons name="calendar-outline" size={48} color={colors.muted} />
              <Text className="text-lg font-semibold text-foreground mt-4">
                No timeline events yet
              </Text>
              <Text className="text-sm text-muted text-center mt-2">
                Events will appear here as you describe your symptoms
              </Text>
            </View>
          )}
        </View>

        {/* Info Box */}
        <View className="mx-6 mb-6 bg-primary/10 border border-primary rounded-xl p-4">
          <Text className="text-sm text-primary font-semibold">
            💡 Timeline Reconstruction
          </Text>
          <Text className="text-sm text-primary/80 mt-2 leading-relaxed">
            Our AI analyzes your responses to create an accurate timeline of your symptoms. You can edit dates and severity as needed.
          </Text>
        </View>

        {/* Footer Spacing */}
        <View className="h-8" />
      </ScrollView>

      {/* Continue Button */}
      <View className="px-6 py-6 border-t border-border">
        <TouchableOpacity
          onPress={() => router.push("/(preparation)/concerns" as any)}
          className="bg-primary py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">Continue to Concerns</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
