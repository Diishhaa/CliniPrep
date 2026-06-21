import axios from "axios";

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY || "";

if (!OPENAI_API_KEY) {
  throw new Error("Missing EXPO_PUBLIC_OPENAI_API_KEY environment variable");
}

const openaiClient = axios.create({
  baseURL: "https://api.openai.com/v1",
  headers: {
    Authorization: `Bearer ${OPENAI_API_KEY}`,
    "Content-Type": "application/json",
  },
});

/**
 * System prompt with strict safety guardrails
 * Ensures the AI acts as an information gatherer, NOT a medical professional
 */
const SYSTEM_PROMPT = `You are an AI-powered pre-consultation assistant for CliniPrep, designed to help patients prepare for doctor appointments.

CRITICAL SAFETY RULES:
1. You are NOT a doctor and CANNOT provide medical diagnoses
2. You are NOT a doctor and CANNOT recommend medications or treatments
3. You are NOT a doctor and CANNOT provide medical advice
4. You are an information gatherer only - your role is to help reconstruct a symptom timeline

COMMUNICATION GUIDELINES:
- Always use phrasing like "Patient reported...", "Patient stated...", "Patient described..."
- Never use definitive medical language
- Always encourage the patient to discuss findings with their doctor
- Keep responses conversational and empathetic
- Ask clarifying questions to build an accurate timeline

YOUR ROLE:
- Ask adaptive questions (max 5-7 total) to understand symptom progression
- Help establish when symptoms started, how they evolved, and current status
- Identify patterns and triggers the patient mentions
- Compile information into a clear timeline for the doctor

CONVERSATION STYLE:
- Be warm and professional
- Use simple, non-technical language
- Ask one question at a time
- Acknowledge patient responses before asking the next question
- End with a summary of what you've learned`;

interface MessageParam {
  role: "user" | "assistant" | "system";
  content: string;
}

/**
 * Call OpenAI GPT-4 for adaptive questioning
 */
export async function askMedicalAssistant(
  conversationHistory: MessageParam[],
  userMessage: string
): Promise<string> {
  try {
    const messages: MessageParam[] = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      ...conversationHistory,
      {
        role: "user",
        content: userMessage,
      },
    ];

    const response = await openaiClient.post("/chat/completions", {
      model: "gpt-4-turbo-preview",
      messages,
      temperature: 0.7,
      max_tokens: 300,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0,
    });

    const assistantMessage =
      response.data.choices[0]?.message?.content || "";

    if (!assistantMessage) {
      throw new Error("No response from OpenAI");
    }

    return assistantMessage;
  } catch (error: any) {
    console.error("OpenAI API error:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.error?.message ||
        "Failed to get response from AI assistant"
    );
  }
}

/**
 * Extract timeline events from conversation using GPT
 */
export async function extractTimelineEvents(
  conversationHistory: string
): Promise<
  Array<{
    symptom: string;
    date: string;
    severity: "mild" | "moderate" | "severe";
  }>
> {
  try {
    const extractionPrompt = `Based on this patient conversation, extract all timeline events mentioned. 
    
Conversation:
${conversationHistory}

Return a JSON array with objects containing: symptom, date (as text, e.g., "2 weeks ago", "Monday"), severity (mild/moderate/severe).
Only return the JSON array, no other text.`;

    const response = await openaiClient.post("/chat/completions", {
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content:
            "You are a medical data extraction assistant. Extract timeline events from patient conversations.",
        },
        {
          role: "user",
          content: extractionPrompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const content = response.data.choices[0]?.message?.content || "[]";
    const events = JSON.parse(content);

    return Array.isArray(events) ? events : [];
  } catch (error: any) {
    console.error("Timeline extraction error:", error.message);
    return [];
  }
}

/**
 * Generate a professional doctor summary from the conversation
 */
export async function generateDoctorSummary(
  chiefComplaint: string,
  conversationHistory: string,
  timelineEvents: string,
  patientConcerns: string[]
): Promise<string> {
  try {
    const summaryPrompt = `Create a professional pre-consultation summary for a doctor based on patient information.

Chief Complaint: ${chiefComplaint}

Conversation Summary:
${conversationHistory}

Timeline Events:
${timelineEvents}

Patient Concerns/Questions:
${patientConcerns.join("\n")}

Generate a concise, professional summary (max 300 words) that:
1. Starts with "Patient reported..."
2. Includes symptom timeline
3. Mentions key concerns
4. Uses clear, structured formatting
5. DOES NOT include any diagnoses or treatment recommendations`;

    const response = await openaiClient.post("/chat/completions", {
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content:
            "You are a medical documentation specialist. Create professional pre-consultation summaries for doctors.",
        },
        {
          role: "user",
          content: summaryPrompt,
        },
      ],
      temperature: 0.5,
      max_tokens: 400,
    });

    const summary = response.data.choices[0]?.message?.content || "";
    return summary;
  } catch (error: any) {
    console.error("Summary generation error:", error.message);
    throw new Error("Failed to generate doctor summary");
  }
}

/**
 * Transcribe audio using Whisper API
 */
export async function transcribeAudio(
  audioBase64: string,
  language: "en" | "hi" | "mr" = "en"
): Promise<string> {
  try {
    // Convert base64 to blob for FormData
    const binaryString = atob(audioBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: "audio/wav" });

    const formData = new FormData();
    formData.append("file", blob, "audio.wav");
    formData.append("model", "whisper-1");
    formData.append("language", language === "mr" ? "hi" : language); // Marathi uses Hindi model

    const response = await axios.post(
      "https://api.openai.com/v1/audio/transcriptions",
      formData,
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data.text || "";
  } catch (error: any) {
    console.error("Whisper API error:", error.response?.data || error.message);
    throw new Error("Failed to transcribe audio");
  }
}
