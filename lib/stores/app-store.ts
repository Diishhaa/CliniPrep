import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Types
export interface TimelineEvent {
  id: string;
  date: string;
  symptom: string;
  severity: "mild" | "moderate" | "severe";
}

export interface PatientConcern {
  id: string;
  text: string;
}

export interface ConversationMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface Preparation {
  id: string;
  appointmentType: "new" | "ongoing" | "followup";
  conversationHistory: ConversationMessage[];
  timelineEvents: TimelineEvent[];
  patientConcerns: PatientConcern[];
  summary: string;
  createdAt: number;
  updatedAt: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: number;
}

// Store State
interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Current Preparation
  currentPreparation: Preparation | null;
  appointmentType: "new" | "ongoing" | "followup" | null;
  conversationHistory: ConversationMessage[];
  timelineEvents: TimelineEvent[];
  patientConcerns: PatientConcern[];

  // Recent Preparations
  recentPreparations: Preparation[];

  // Accessibility
  largeTextMode: boolean;
  voiceFirstMode: boolean;
  highContrastMode: boolean;
  elderlyMode: boolean;
  language: "en" | "hi" | "mr";

  // Actions
  setUser: (user: User | null) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;

  // Preparation Actions
  startNewPreparation: (appointmentType: "new" | "ongoing" | "followup") => void;
  addConversationMessage: (message: ConversationMessage) => void;
  addTimelineEvent: (event: TimelineEvent) => void;
  removeTimelineEvent: (id: string) => void;
  updateTimelineEvent: (id: string, updates: Partial<TimelineEvent>) => void;
  addPatientConcern: (concern: PatientConcern) => void;
  removePatientConcern: (id: string) => void;
  setSummary: (summary: string) => void;
  savePreparation: () => void;
  clearCurrentPreparation: () => void;

  // Recent Preparations
  addRecentPreparation: (preparation: Preparation) => void;
  setRecentPreparations: (preparations: Preparation[]) => void;

  // Accessibility
  toggleLargeTextMode: () => void;
  toggleVoiceFirstMode: () => void;
  toggleHighContrastMode: () => void;
  toggleElderlyMode: () => void;
  setLanguage: (lang: "en" | "hi" | "mr") => void;
}

// Create Store
export const useAppStore = create<AppState>()(
  persist(
    (set: any, get: () => AppState) => ({
      // Initial Auth State
      user: null,
      isAuthenticated: false,
      isLoading: false,

      // Initial Preparation State
      currentPreparation: null,
      appointmentType: null,
      conversationHistory: [],
      timelineEvents: [],
      patientConcerns: [],

      // Initial Recent Preparations
      recentPreparations: [],

      // Initial Accessibility State
      largeTextMode: false,
      voiceFirstMode: false,
      highContrastMode: false,
      elderlyMode: false,
      language: "en",

      // Auth Actions
      setUser: (user: User | null) => set({ user }),
      setIsAuthenticated: (value: boolean) => set({ isAuthenticated: value }),
      setIsLoading: (value: boolean) => set({ isLoading: value }),

      // Preparation Actions
      startNewPreparation: (appointmentType: "new" | "ongoing" | "followup") => {
        const id = `prep_${Date.now()}`;
        set({
          appointmentType,
          currentPreparation: {
            id,
            appointmentType,
            conversationHistory: [],
            timelineEvents: [],
            patientConcerns: [],
            summary: "",
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          conversationHistory: [],
          timelineEvents: [],
          patientConcerns: [],
        });
      },

      addConversationMessage: (message: ConversationMessage) => {
        set((state: AppState) => ({
          conversationHistory: [...state.conversationHistory, message],
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                conversationHistory: [...state.currentPreparation.conversationHistory, message],
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      addTimelineEvent: (event: TimelineEvent) => {
        set((state: AppState) => ({
          timelineEvents: [...state.timelineEvents, event],
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                timelineEvents: [...state.currentPreparation.timelineEvents, event],
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      removeTimelineEvent: (id: string) => {
        set((state: AppState) => ({
          timelineEvents: state.timelineEvents.filter((e: TimelineEvent) => e.id !== id),
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                timelineEvents: state.currentPreparation.timelineEvents.filter(
                  (e: TimelineEvent) => e.id !== id
                ),
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      updateTimelineEvent: (id: string, updates: Partial<TimelineEvent>) => {
        set((state: AppState) => ({
          timelineEvents: state.timelineEvents.map((e: TimelineEvent) =>
            e.id === id ? { ...e, ...updates } : e
          ),
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                timelineEvents: state.currentPreparation.timelineEvents.map((e: TimelineEvent) =>
                  e.id === id ? { ...e, ...updates } : e
                ),
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      addPatientConcern: (concern: PatientConcern) => {
        set((state: AppState) => ({
          patientConcerns: [...state.patientConcerns, concern],
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                patientConcerns: [...state.currentPreparation.patientConcerns, concern],
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      removePatientConcern: (id: string) => {
        set((state: AppState) => ({
          patientConcerns: state.patientConcerns.filter((c: PatientConcern) => c.id !== id),
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                patientConcerns: state.currentPreparation.patientConcerns.filter(
                  (c: PatientConcern) => c.id !== id
                ),
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      setSummary: (summary: string) => {
        set((state: AppState) => ({
          currentPreparation: state.currentPreparation
            ? {
                ...state.currentPreparation,
                summary,
                updatedAt: Date.now(),
              }
            : null,
        }));
      },

      savePreparation: () => {
        const state = get();
        if (state.currentPreparation) {
          set((s: AppState) => ({
            recentPreparations: [state.currentPreparation!, ...s.recentPreparations],
          }));
        }
      },

      clearCurrentPreparation: () => {
        set({
          currentPreparation: null,
          appointmentType: null,
          conversationHistory: [],
          timelineEvents: [],
          patientConcerns: [],
        });
      },

      // Recent Preparations
      addRecentPreparation: (preparation: Preparation) => {
        set((state: AppState) => ({
          recentPreparations: [preparation, ...state.recentPreparations],
        }));
      },

      setRecentPreparations: (preparations: Preparation[]) => {
        set({ recentPreparations: preparations });
      },

      // Accessibility
      toggleLargeTextMode: () => {
        set((state: AppState) => ({ largeTextMode: !state.largeTextMode }));
      },

      toggleVoiceFirstMode: () => {
        set((state: AppState) => ({ voiceFirstMode: !state.voiceFirstMode }));
      },

      toggleHighContrastMode: () => {
        set((state: AppState) => ({ highContrastMode: !state.highContrastMode }));
      },

      toggleElderlyMode: () => {
        set((state: AppState) => ({ elderlyMode: !state.elderlyMode }));
      },

      setLanguage: (lang: "en" | "hi" | "mr") => {
        set({ language: lang });
      },
    }),
    {
      name: "cliniprep-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: AppState) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        recentPreparations: state.recentPreparations,
        largeTextMode: state.largeTextMode,
        voiceFirstMode: state.voiceFirstMode,
        highContrastMode: state.highContrastMode,
        elderlyMode: state.elderlyMode,
        language: state.language,
      }),
    }
  )
);
