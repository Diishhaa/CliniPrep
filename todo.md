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


## MAJOR VERSION UPGRADE - MVP PRODUCTION READY

### UI/UX Redesign (Premium, Modern Healthcare Aesthetic)
- [x] Update theme colors: soft off-white (#F8FBFF), healthcare blue (#3B82F6), mint green (#14B8A6), dark slate (#1E293B)
- [x] Implement card-based layout with soft shadows and rounded corners (2xl/3xl)
- [ ] Refactor all screens with breathable, heavily padded spacing
- [ ] Update typography: bold headers with high contrast
- [ ] Refresh login/signup screens with premium card UI
- [ ] Update home screen with modern card-based layout
- [x] Refactor AI interview screen with improved chat bubble styling
- [ ] Update settings screen with modern toggles and spacing
- [x] Ensure consistent shadow and border styling across all components

### Supabase Database & Authentication
- [x] Create PostgreSQL schema: users, preparations, timeline_events, patient_concerns
- [x] Implement Supabase Auth utilities
- [ ] Implement Guest Mode authentication
- [ ] Wire up login/signup screens to Supabase
- [ ] Add session persistence with AsyncStorage
- [ ] Implement logout functionality
- [ ] Add error handling for auth failures

### AI Interview Integration (Core Feature)
- [x] Connect OpenAI GPT-4 API for adaptive questioning
- [x] Implement system prompt with safety guardrails (no diagnosis, no treatment advice)
- [ ] Build adaptive question logic (max 5-7 questions)
- [x] Implement symptom extraction and timeline reconstruction
- [x] Add conversation state management
- [ ] Implement message streaming for real-time responses
- [x] Add multilingual support (English, Hindi, Marathi) in prompts

### Voice Transcription (Whisper API)
- [ ] Integrate expo-audio for recording
- [ ] Implement microphone button in AI interview screen
- [ ] Connect OpenAI Whisper API for transcription
- [ ] Support mixed language input (English, Hindi, Marathi)
- [ ] Add recording UI feedback (waveform, timer, stop button)
- [ ] Implement error handling for audio failures
- [ ] Test transcription accuracy

### Timeline & Summary Visualization
- [ ] Enhance timeline screen with colored nodes and visual hierarchy
- [ ] Implement vertical timeline with event connections
- [ ] Build professional doctor summary screen
- [ ] Compile Chief Complaint, Timeline, Concerns into formatted summary
- [ ] Add summary preview before export

### PDF Generation & Export
- [x] Install react-native-pdf-lib (using @react-pdf/renderer)
- [x] Implement PDF generation for 1-page doctor summary
- [x] Add professional formatting (headers, sections, spacing)
- [x] Implement PDF download functionality
- [x] Implement PDF share via system share sheet
- [ ] Test PDF output on iOS and Android

### Data Persistence & Database
- [x] Create Supabase schema with migrations
- [ ] Save all preparations to Supabase
- [ ] Save timeline events to database
- [ ] Save patient concerns to database
- [ ] Implement recent summaries retrieval from database
- [ ] Add data sync across sessions
- [ ] Implement error handling for database operations

### Safety Guardrails & Compliance
- [ ] Inject strict system prompt into OpenAI calls
- [ ] Implement "Patient reported..." phrasing in all AI responses
- [ ] Add disclaimer on summary screen
- [ ] Prevent diagnosis or treatment advice in responses
- [ ] Add audit logging for compliance

### Testing & Refinement
- [ ] End-to-end user flow testing
- [ ] Test on iOS and Android devices
- [ ] Verify all API integrations working
- [ ] Performance optimization
- [ ] Fix any UI/UX issues
- [ ] Accessibility testing
- [ ] Create final checkpoint
