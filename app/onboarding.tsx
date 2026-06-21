import { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

const { width } = Dimensions.get("window");

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: "Prepare Before Appointments",
    description: "Get organized and ready for your doctor visit with our AI assistant",
    icon: "📋",
  },
  {
    id: 2,
    title: "AI Helps Organize Symptoms",
    description: "Tell us about your symptoms and let AI help structure your medical history",
    icon: "🤖",
  },
  {
    id: 3,
    title: "Generate Doctor-Ready Summary",
    description: "Get a professional summary to share with your doctor in seconds",
    icon: "📄",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.replace("/(auth)/login" as any);
    }
  };

  const handleSkip = () => {
    router.replace("/(auth)/login" as any);
  };

  const slide = slides[currentSlide];

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1 justify-between py-8">
      {/* Skip Button */}
      <View className="flex-row justify-end px-6">
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-primary font-semibold text-base">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View className="flex-1 items-center justify-center gap-8 px-6">
        {/* Icon */}
        <Text className="text-8xl">{slide.icon}</Text>

        {/* Title */}
        <Text className="text-3xl font-bold text-foreground text-center">{slide.title}</Text>

        {/* Description */}
        <Text className="text-lg text-muted text-center leading-relaxed">{slide.description}</Text>

        {/* Dots Indicator */}
        <View className="flex-row gap-2 mt-4">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentSlide ? "bg-primary w-8" : "bg-border w-2"
              }`}
            />
          ))}
        </View>
      </View>

      {/* Buttons */}
      <View className="gap-4 px-6">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-primary py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">
            {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
