import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAppStore } from "@/lib/stores/app-store";

export default function LoginScreen() {
  const router = useRouter();
  const colors = useColors();
  const { setUser, setIsAuthenticated, setIsLoading, isLoading } = useAppStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleEmailLogin = async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement Supabase email login
      // For now, simulate login
      setUser({
        id: `user_${Date.now()}`,
        email,
        createdAt: Date.now(),
      });
      setIsAuthenticated(true);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // TODO: Implement Google OAuth with Supabase
      // For now, simulate login
      setUser({
        id: `user_${Date.now()}`,
        email: "user@example.com",
        createdAt: Date.now(),
      });
      setIsAuthenticated(true);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Google login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    try {
      // Guest login - no authentication required
      setIsAuthenticated(true);
      router.replace("/(tabs)");
    } catch (err) {
      setError("Guest login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center px-6 gap-8">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-4xl font-bold text-foreground">Welcome Back</Text>
            <Text className="text-base text-muted">Sign in to continue your preparation</Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-error/10 border border-error rounded-lg p-4">
              <Text className="text-error text-sm">{error}</Text>
            </View>
          ) : null}

          {/* Email Input */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-foreground">Email</Text>
            <TextInput
              placeholder="you@example.com"
              placeholderTextColor={colors.muted}
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-foreground">Password</Text>
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={colors.muted}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
              secureTextEntry
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            />
          </View>

          {/* Email Login Button */}
          <TouchableOpacity
            onPress={handleEmailLogin}
            disabled={isLoading}
            className="bg-primary py-4 rounded-full items-center"
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-semibold text-lg">Continue with Email</Text>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center gap-4">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-muted text-sm">or</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* Google Login Button */}
          <TouchableOpacity
            onPress={handleGoogleLogin}
            disabled={isLoading}
            className="bg-surface border border-border py-4 rounded-full items-center"
          >
            <Text className="text-foreground font-semibold text-lg">Continue with Google</Text>
          </TouchableOpacity>

          {/* Guest Login Button */}
          <TouchableOpacity
            onPress={handleGuestLogin}
            disabled={isLoading}
            className="items-center py-3"
          >
            <Text className="text-primary font-semibold text-base">Continue as Guest</Text>
          </TouchableOpacity>

          {/* Signup Link */}
          <View className="flex-row justify-center gap-1 mt-4">
            <Text className="text-muted text-sm">Don't have an account?</Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/signup" as any)}>
              <Text className="text-primary font-semibold text-sm">Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
