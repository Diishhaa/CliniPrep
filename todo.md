# CliniPrep Development TODO

## Phase 1: Project Setup & Branding
- [x] Generate custom app logo and update app.config.ts
- [x] Update theme colors in theme.config.js to match CliniPrep palette
- [x] Set up Supabase project and environment variables
- [x] Configure OpenAI API keys (GPT and Whisper)
- [ ] Set up database schema (Users, Preparations, TimelineEvents, PatientConcerns)

## Phase 2: Authentication & Navigation
- [x] Build Splash Screen with auto-navigation logic
- [x] Build Onboarding carousel (3 slides)
- [ ] Implement Supabase Auth (email signup/login)
- [ ] Implement Google OAuth login
- [x] Implement Guest login (no account required)
- [x] Set up navigation structure (tabs, stacks)
- [x] Create auth state management with Zustand

## Phase 3: Core Screens
- [x] Build Home Screen with greeting and recent summaries
- [x] Build Appointment Context selection screen
- [x] Build AI Interview screen with chat interface
- [ ] Implement voice input with Whisper transcription
- [x] Implement text input with form validation
- [x] Build Timeline Review screen with vertical timeline
- [x] Build Patient Concerns screen with chips
- [x] Build Doctor Summary screen with formatted output

## Phase 4: AI Integration
- [ ] Implement OpenAI GPT integration for adaptive questioning
- [ ] Implement symptom extraction from conversation
- [ ] Implement timeline reconstruction from extracted data
- [ ] Implement multilingual support (English, Hindi, Marathi)
- [ ] Implement medical summary generation
- [ ] Add safety guardrails (no diagnosis, no treatment advice)

## Phase 5: PDF & Export Features
- [ ] Implement PDF generation for doctor summary
- [ ] Add PDF download functionality
- [ ] Add PDF share functionality (via system share sheet)
- [ ] Test PDF output formatting and readability

## Phase 6: Database & Persistence
- [ ] Create Supabase tables (Users, Preparations, TimelineEvents, PatientConcerns)
- [ ] Implement data persistence for preparations
- [ ] Implement recent summaries retrieval
- [ ] Add error handling for database operations
- [ ] Test data sync across sessions

## Phase 7: Accessibility Features
- [ ] Implement Large Text Mode toggle
- [ ] Implement Voice First Mode toggle
- [ ] Implement High Contrast Mode toggle
- [ ] Implement Elderly Mode toggle
- [ ] Add accessibility settings screen
- [ ] Test with screen readers (iOS VoiceOver, Android TalkBack)

## Phase 8: Polish & Testing
- [ ] Add loading states and spinners
- [ ] Add error handling and user feedback
- [ ] Add haptic feedback to interactions
- [ ] Test end-to-end user flows
- [ ] Test on iOS and Android
- [ ] Verify accessibility compliance
- [ ] Performance optimization
- [ ] Final UI/UX review

## Phase 9: Documentation & Deployment
- [ ] Create comprehensive README
- [ ] Document API integration setup
- [ ] Document environment variables
- [ ] Create deployment instructions
- [ ] Generate APK for Android
- [ ] Test on physical devices
- [ ] Create user guide for accessibility features

## Known Constraints
- App must NOT provide medical diagnoses
- App must NOT recommend medications
- App must NOT provide treatment advice
- App must NOT act as a doctor
- All medical language must use "patient reported/stated/described" phrasing
- Support multilingual input (English, Hindi, Marathi)
- Elderly-friendly design (large text, simple navigation, minimal clutter)
