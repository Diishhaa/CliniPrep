import { Stack } from "expo-router";

export default function PreparationLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="appointment-context" />
      <Stack.Screen name="ai-interview" />
      <Stack.Screen name="timeline" />
      <Stack.Screen name="concerns" />
      <Stack.Screen name="summary" />
    </Stack>
  );
}
