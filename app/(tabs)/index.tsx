import { View, Text, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, recentPreparations } = useAppStore();

  const handleStartPreparation = () => {
    router.push("/(preparation)/appointment-context" as any);
  };

  const handleOpenSettings = () => {
    router.push("/(tabs)/settings" as any);
  };

  const handleOpenSummary = (id: string) => {
    router.push({
      pathname: "/(preparation)/summary" as any,
      params: { id },
    });
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const appointmentTypeLabel = (type: string) => {
    switch (type) {
      case "new":
        return "New Health Problem";
      case "ongoing":
        return "Ongoing Health Issue";
      case "followup":
        return "Follow-Up Visit";
      default:
        return "Appointment";
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Settings */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <View>
            <Text className="text-sm text-muted">Welcome back,</Text>
            <Text className="text-2xl font-bold text-foreground">{user?.name || "Guest"}</Text>
          </View>
          <TouchableOpacity
            onPress={handleOpenSettings}
            className="p-2 bg-surface rounded-full"
          >
            <Ionicons name="settings-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Greeting Section */}
        <View className="px-6 py-4">
          <Text className="text-xl font-semibold text-foreground mb-2">
            How can I help you today?
          </Text>
          <Text className="text-sm text-muted mb-6">
            Prepare for your appointment with AI assistance
          </Text>

          {/* Primary Action Button */}
          <TouchableOpacity
            onPress={handleStartPreparation}
            className="bg-primary py-4 rounded-2xl items-center shadow-lg"
          >
            <Text className="text-white font-bold text-lg">Start Appointment Preparation</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Summaries Section */}
        {recentPreparations.length > 0 && (
          <View className="px-6 py-6">
            <Text className="text-lg font-bold text-foreground mb-4">Recent Summaries</Text>

            <FlatList
              data={recentPreparations}
              scrollEnabled={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleOpenSummary(item.id)}
                  className="bg-surface border border-border rounded-xl p-4 mb-3"
                >
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-primary mb-1">
                        {appointmentTypeLabel(item.appointmentType)}
                      </Text>
                      <Text className="text-xs text-muted">
                        {formatDate(item.createdAt)}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={colors.muted} />
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* Empty State */}
        {recentPreparations.length === 0 && (
          <View className="px-6 py-12 items-center">
            <Text className="text-lg font-semibold text-foreground mb-2">
              No summaries yet
            </Text>
            <Text className="text-sm text-muted text-center">
              Start your first appointment preparation to see summaries here
            </Text>
          </View>
        )}

        {/* Footer Spacing */}
        <View className="h-8" />
      </ScrollView>
    </ScreenContainer>
  );
}
