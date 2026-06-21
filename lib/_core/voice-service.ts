import * as Audio from "expo-audio";
import * as FileSystem from "expo-file-system/legacy";
import { transcribeAudio } from "./openai-service";

let recording: any = null;
let recordingUri: string | null = null;

/**
 * Initialize audio recording
 */
export async function initializeAudio(): Promise<void> {
  try {
    // Set audio mode
    await Audio.setAudioModeAsync({
      allowsRecording: true,
      playsInSilentMode: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    } as any);
  } catch (error) {
    console.error("Audio initialization error:", error);
    throw error;
  }
}

/**
 * Start recording audio
 */
export async function startRecording(): Promise<void> {
  try {
    if (recording) {
      await stopRecording();
    }

    const newRecording = new (Audio as any).Recording();
    await newRecording.prepareToRecordAsync({} as any);
    await newRecording.startAsync();
    recording = newRecording;
  } catch (error) {
    console.error("Start recording error:", error);
    throw new Error("Failed to start recording");
  }
}

/**
 * Stop recording and get the URI
 */
export async function stopRecording(): Promise<string> {
  try {
    if (!recording) {
      throw new Error("No active recording");
    }

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    recording = null;

    if (!uri) {
      throw new Error("Failed to get recording URI");
    }

    recordingUri = uri;
    return uri;
  } catch (error) {
    console.error("Stop recording error:", error);
    throw new Error("Failed to stop recording");
  }
}

/**
 * Convert audio file to base64
 */
export async function audioToBase64(uri: string): Promise<string> {
  try {
    const fileContent = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return fileContent;
  } catch (error) {
    console.error("Audio to base64 error:", error);
    throw new Error("Failed to convert audio to base64");
  }
}

/**
 * Transcribe recorded audio
 */
export async function transcribeRecordedAudio(
  uri: string,
  language: "en" | "hi" | "mr" = "en"
): Promise<string> {
  try {
    // Convert audio to base64
    const audioBase64 = await audioToBase64(uri);

    // Transcribe using Whisper API
    const transcript = await transcribeAudio(audioBase64, language);

    // Clean up recording file
    try {
      await FileSystem.deleteAsync(uri);
    } catch (e) {
      console.warn("Failed to delete recording file:", e);
    }

    return transcript;
  } catch (error) {
    console.error("Transcription error:", error);
    throw error;
  }
}

/**
 * Get recording duration (in milliseconds)
 */
export function getRecordingDuration(): number {
  if (!recording) return 0;
  return (recording.getDurationMillis?.() || 0) as number;
}

/**
 * Check if currently recording
 */
export function isRecording(): boolean {
  return recording !== null;
}

/**
 * Cancel recording without saving
 */
export async function cancelRecording(): Promise<void> {
  try {
    if (recording) {
      await recording.stopAndUnloadAsync();
      recording = null;
      recordingUri = null;
    }
  } catch (error) {
    console.error("Cancel recording error:", error);
  }
}
