import { useEffect } from "react";
import { View, Text, Image } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useAppStore } from "@/lib/stores/app-store";

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAppStore();

  useEffect(() => {
    // Auto-navigate after 2.5 seconds
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace("/(tabs)");
      } else {
        router.replace("/onboarding" as any);
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  return (
    <ScreenContainer containerClassName="bg-gradient-to-b from-primary to-secondary" className="flex-1 items-center justify-center">
      <View className="items-center gap-6">
        {/* Logo */}
        <Image
          source={require("@/assets/images/icon.png")}
          className="w-32 h-32 rounded-3xl"
          resizeMode="contain"
        />

        {/* Tagline */}
        <View className="items-center gap-2">
          <Text className="text-4xl font-bold text-white text-center">CliniPrep</Text>
          <Text className="text-lg text-white text-center opacity-90">
            Prepare Better. Consult Smarter.
          </Text>
        </View>

        {/* Subtitle */}
        <Text className="text-sm text-white text-center opacity-75 mt-4">
          AI-powered pre-consultation assistant
        </Text>
      </View>
    </ScreenContainer>
  );
}
