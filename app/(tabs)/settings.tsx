import { View, Text, ScrollView, TouchableOpacity, Switch } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useColors();
  const {
    largeTextMode,
    voiceFirstMode,
    highContrastMode,
    elderlyMode,
    language,
    toggleLargeTextMode,
    toggleVoiceFirstMode,
    toggleHighContrastMode,
    toggleElderlyMode,
    setLanguage,
    user,
    setIsAuthenticated,
  } = useAppStore();

  const handleLogout = () => {
    setIsAuthenticated(false);
    router.replace("/splash" as any);
  };

  const SettingRow = ({
    label,
    description,
    value,
    onToggle,
  }: {
    label: string;
    description?: string;
    value: boolean;
    onToggle: () => void;
  }) => (
    <View className="flex-row items-center justify-between py-4 px-6 border-b border-border">
      <View className="flex-1">
        <Text className="text-base font-semibold text-foreground">{label}</Text>
        {description && <Text className="text-sm text-muted mt-1">{description}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={value ? colors.primary : colors.muted}
      />
    </View>
  );

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center gap-4 px-6 py-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-foreground">Settings</Text>
        </View>

        {/* Account Section */}
        {user && (
          <View className="px-6 py-6">
            <Text className="text-sm font-semibold text-muted uppercase mb-4">Account</Text>
            <View className="bg-surface border border-border rounded-xl p-4">
              <Text className="text-base font-semibold text-foreground">{user.name || user.email}</Text>
              <Text className="text-sm text-muted mt-1">{user.email}</Text>
            </View>
          </View>
        )}

        {/* Accessibility Section */}
        <View className="py-6">
          <Text className="text-sm font-semibold text-muted uppercase px-6 mb-4">Accessibility</Text>

          <SettingRow
            label="Large Text Mode"
            description="Increase font sizes for better readability"
            value={largeTextMode}
            onToggle={toggleLargeTextMode}
          />

          <SettingRow
            label="Voice First Mode"
            description="Prioritize voice input throughout the app"
            value={voiceFirstMode}
            onToggle={toggleVoiceFirstMode}
          />

          <SettingRow
            label="High Contrast Mode"
            description="Improve color contrast for better visibility"
            value={highContrastMode}
            onToggle={toggleHighContrastMode}
          />

          <SettingRow
            label="Elderly Mode"
            description="Simplified interface with larger buttons"
            value={elderlyMode}
            onToggle={toggleElderlyMode}
          />
        </View>

        {/* Language Section */}
        <View className="py-6">
          <Text className="text-sm font-semibold text-muted uppercase px-6 mb-4">Language</Text>

          {["en", "hi", "mr"].map((lang) => (
            <TouchableOpacity
              key={lang}
              onPress={() => setLanguage(lang as "en" | "hi" | "mr")}
              className={`flex-row items-center justify-between py-4 px-6 border-b border-border ${
                language === lang ? "bg-primary/5" : ""
              }`}
            >
              <Text className={`text-base font-semibold ${language === lang ? "text-primary" : "text-foreground"}`}>
                {lang === "en" ? "English" : lang === "hi" ? "हिंदी" : "मराठी"}
              </Text>
              {language === lang && (
                <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* About Section */}
        <View className="py-6">
          <Text className="text-sm font-semibold text-muted uppercase px-6 mb-4">About</Text>

          <View className="px-6 py-4 border-b border-border">
            <Text className="text-base font-semibold text-foreground">CliniPrep</Text>
            <Text className="text-sm text-muted mt-1">Version 1.0.0</Text>
          </View>

          <View className="px-6 py-4 border-b border-border">
            <Text className="text-base font-semibold text-foreground mb-2">About This App</Text>
            <Text className="text-sm text-muted leading-relaxed">
              CliniPrep is an AI-powered pre-consultation assistant that helps patients prepare for doctor appointments.
            </Text>
          </View>
        </View>

        {/* Logout Section */}
        <View className="px-6 py-6">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error/10 border border-error rounded-xl py-4 items-center"
          >
            <Text className="text-error font-semibold text-base">Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Spacing */}
        <View className="h-8" />
      </ScrollView>
    </ScreenContainer>
  );
}
