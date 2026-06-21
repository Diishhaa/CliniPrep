# CliniPrep Mobile App Design Plan

## Overview

CliniPrep is an AI-powered pre-consultation assistant that helps patients prepare for doctor appointments through guided conversations. The app must feel friendly, minimal, bright, and modern while being elderly-friendly and easy to use under stress.

**Design Principle:** One-handed usage in portrait orientation (9:16). Every screen should feel like a first-party iOS app following Apple Human Interface Guidelines.

---

## Screen List

1. **Splash Screen** — App launch with logo and tagline
2. **Onboarding (3 slides)** — Introduction to app features
3. **Authentication** — Email, Google, or Guest login
4. **Home Screen** — Main hub with greeting and recent summaries
5. **Appointment Context** — Select appointment type
6. **AI Interview** — Chat-based symptom collection with voice/text input
7. **Timeline Review** — Vertical timeline of symptom progression
8. **Patient Concerns** — Collect questions and concerns for doctor
9. **Doctor Summary** — Final report with PDF export/share
10. **Settings/Accessibility** — App preferences and accessibility modes

---

## Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary | #3B82F6 | #3B82F6 | Buttons, links, accents |
| Secondary | #14B8A6 | #14B8A6 | Timeline nodes, highlights |
| Accent | #FB923C | #FB923C | Warnings, important info |
| Success | #22C55E | #22C55E | Confirmations, checkmarks |
| Background | #F8FBFF | #1A1A1A | Screen background |
| Surface | #FFFFFF | #2D2D2D | Cards, modals |
| Text (Foreground) | #1E293B | #F5F5F5 | Primary text |
| Text (Muted) | #64748B | #A0A0A0 | Secondary text |
| Border | #E2E8F0 | #404040 | Dividers, borders |

---

## Screen Details

### 1. Splash Screen
- **Content:** CliniPrep logo (centered), tagline "Prepare Better. Consult Smarter." below
- **Visual:** Soft healthcare illustration (optional animated entrance)
- **Duration:** 2-3 seconds before auto-navigating to Onboarding or Home (if logged in)
- **Functionality:** Check if user is logged in; route accordingly

### 2. Onboarding (3 Slides)
- **Slide 1:** "Prepare Before Appointments" — Show patient thinking about appointment
- **Slide 2:** "AI Helps Organize Symptoms" — Show conversation bubbles
- **Slide 3:** "Generate a Doctor-Ready Summary" — Show document/report
- **Navigation:** Skip button (top-left), Next/Get Started button (bottom-right)
- **Buttons:** "Skip" → Home, "Next" → next slide, "Get Started" → Authentication

### 3. Authentication Screen
- **Title:** "Welcome to CliniPrep"
- **Subtitle:** "Prepare for your appointment with AI assistance"
- **Buttons (stacked):**
  - "Continue with Email" (primary, blue)
  - "Continue with Google" (secondary, white with border)
  - "Continue as Guest" (tertiary, text-only link)
- **Layout:** Centered, with safe spacing for one-handed use
- **Email Flow:** Simple form (email, password, confirm password)
- **Guest Flow:** Direct to Home without account

### 4. Home Screen
- **Header:** Greeting (e.g., "How can I help you today?")
- **Primary Action:** Large button "Start Appointment Preparation" (blue, full-width)
- **Secondary Section:** "Recent Summaries" (list of past preparations with dates)
- **Footer:** Settings/Accessibility shortcut (gear icon, bottom-right)
- **Empty State:** If no recent summaries, show encouraging message

### 5. Appointment Context Screen
- **Question:** "What is today's appointment about?"
- **Selectable Cards (stacked, full-width):**
  - "New Health Problem" (icon: plus)
  - "Ongoing Health Issue" (icon: refresh)
  - "Follow-Up Visit" (icon: checkmark)
- **Selection:** Only one allowed; highlight selected card with primary color
- **Button:** "Continue" (bottom, full-width, disabled until selection made)

### 6. AI Interview Screen
- **Header:** Progress indicator (e.g., "Question 1 of 5")
- **AI Avatar:** Small circular icon/avatar at top
- **Conversation Area:** Scrollable chat-like interface
  - AI messages: left-aligned, light background
  - User messages: right-aligned, primary color background
- **Input Area (bottom):**
  - Text input field with send button
  - Voice button (microphone icon) for speech input
  - Visual indicator when recording
- **Adaptive Questions:** 5-7 questions based on appointment type and previous answers
- **Example Questions:**
  - "What brings you to the doctor today?"
  - "When did symptoms start?"
  - "What symptom came first?"
  - "Is it getting better or worse?"
  - "What concerns you most?"

### 7. Timeline Review Screen
- **Title:** "Symptom Timeline"
- **Timeline Display:**
  - Vertical timeline with colored nodes (secondary color)
  - Each node shows date and symptom
  - Smooth animations on entry
- **Editable:** Allow users to tap nodes to edit dates/symptoms
- **Button:** "Next" (bottom, full-width)

### 8. Patient Concerns Screen
- **Question:** "What would you like your doctor to help you understand?"
- **Suggested Chips (selectable):**
  - "Why is this happening?"
  - "Do I need tests?"
  - "Is this serious?"
  - "Treatment options to discuss"
- **Custom Entry:** Text input to add custom concerns
- **Display:** Selected concerns as removable chips
- **Button:** "Generate Summary" (bottom, full-width)

### 9. Doctor Summary Screen
- **Sections (scrollable):**
  - Chief Complaint
  - Symptom Timeline (compact)
  - Current Symptoms
  - Patient Concerns
  - AI Summary
- **Professional Formatting:** Clean, readable in under 30 seconds
- **Buttons (bottom):**
  - "Download PDF" (primary)
  - "Share PDF" (secondary)
  - "Start New Preparation" (tertiary)

### 10. Settings/Accessibility Screen
- **Accessibility Modes:**
  - Large Text Mode (toggle)
  - Voice First Mode (toggle)
  - High Contrast Mode (toggle)
  - Elderly Mode (toggle)
- **App Settings:**
  - Language selection (English, Hindi, Marathi)
  - Dark mode toggle
  - About / Help
  - Logout (if logged in)

---

## Key User Flows

### Flow 1: New User → Appointment Preparation
1. Splash → Onboarding (skip or complete) → Authentication (email/Google/guest)
2. Home → "Start Appointment Preparation" → Appointment Context
3. Select appointment type → AI Interview (5-7 questions with voice/text)
4. Timeline Review (auto-generated) → Patient Concerns (add questions)
5. Doctor Summary → Download/Share PDF

### Flow 2: Returning User → Quick Preparation
1. Home (logged in) → "Start Appointment Preparation"
2. Appointment Context → AI Interview → Timeline → Concerns → Summary

### Flow 3: View Recent Summary
1. Home → Tap on recent summary card → View/Download/Share PDF

### Flow 4: Accessibility Settings
1. Home → Settings icon → Enable accessibility mode → Apply to current/future sessions

---

## Interaction Patterns

### Buttons
- **Primary (Blue):** Main actions (Continue, Generate, Download)
- **Secondary (White/Border):** Alternative actions (Skip, Share)
- **Tertiary (Text):** Minimal actions (Help, About, Logout)
- **Disabled State:** 50% opacity, no interaction

### Input Fields
- **Text Input:** Rounded corners, border on focus, clear button
- **Voice Input:** Microphone icon, visual recording indicator (pulsing animation)
- **Chips:** Selectable tags with checkmark, removable with X

### Feedback
- **Press Feedback:** Scale 0.97 + haptic (light) on primary buttons
- **Loading:** Spinner or skeleton screens during AI processing
- **Success:** Green checkmark + haptic (success notification)
- **Error:** Red banner with error message + haptic (error notification)

---

## Accessibility Features

### Large Text Mode
- Increase all font sizes by 20-30%
- Adjust spacing proportionally

### Voice First Mode
- Prioritize voice input in AI Interview
- Add audio feedback for all actions
- Screen reader optimization

### High Contrast Mode
- Increase color contrast ratios (WCAG AAA)
- Thicker borders and larger touch targets

### Elderly Mode
- Larger buttons (minimum 48pt)
- Simplified screens (fewer options)
- Reduced text (shorter sentences)
- Larger fonts (18pt minimum)
- Simplified color palette (fewer colors)

---

## Technical Considerations

- **State Management:** Zustand for conversation state, timeline, and concerns
- **Animations:** React Native Reanimated for smooth transitions
- **Voice Input:** OpenAI Whisper API for transcription
- **AI Integration:** OpenAI GPT API for adaptive questioning and summary generation
- **PDF Generation:** react-native-pdf-lib for doctor-ready reports
- **Forms:** React Hook Form for input validation
- **Database:** Supabase PostgreSQL for storing preparations and summaries
- **Authentication:** Supabase Auth (email, Google OAuth)

---

## Design Tokens (Tailwind)

All colors, spacing, and typography are defined in `theme.config.js` and `tailwind.config.js`. Use Tailwind classes directly in components for consistency.

### Spacing Scale
- `p-2` (8px), `p-4` (16px), `p-6` (24px), `p-8` (32px)

### Typography
- **Heading 1:** 32px, bold (text-4xl)
- **Heading 2:** 24px, semibold (text-2xl)
- **Body:** 16px, regular (text-base)
- **Caption:** 14px, regular (text-sm)

### Border Radius
- Small: 8px (rounded)
- Medium: 12px (rounded-lg)
- Large: 16px (rounded-2xl)
- Full: 9999px (rounded-full)

---

## Next Steps

1. Build Splash Screen with auto-navigation
2. Build Onboarding carousel
3. Implement Authentication (email, Google, guest)
4. Build Home Screen with recent summaries
5. Build Appointment Context selection
6. Build AI Interview with OpenAI integration
7. Build Timeline Review with animations
8. Build Patient Concerns collection
9. Build Doctor Summary with PDF export
10. Implement Accessibility features
11. Add Supabase database integration
12. Polish and test end-to-end
