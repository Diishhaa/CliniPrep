-- Create users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  language TEXT DEFAULT 'en' CHECK (language IN ('en', 'hi', 'mr')),
  large_text_mode BOOLEAN DEFAULT FALSE,
  voice_first_mode BOOLEAN DEFAULT FALSE,
  high_contrast_mode BOOLEAN DEFAULT FALSE,
  elderly_mode BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create preparations table
CREATE TABLE IF NOT EXISTS public.preparations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  appointment_type TEXT NOT NULL CHECK (appointment_type IN ('new', 'ongoing', 'followup')),
  chief_complaint TEXT,
  summary TEXT,
  conversation_history JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create timeline_events table
CREATE TABLE IF NOT EXISTS public.timeline_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  preparation_id UUID NOT NULL REFERENCES public.preparations(id) ON DELETE CASCADE,
  symptom TEXT NOT NULL,
  date TEXT NOT NULL,
  severity TEXT CHECK (severity IN ('mild', 'moderate', 'severe')),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create patient_concerns table
CREATE TABLE IF NOT EXISTS public.patient_concerns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  preparation_id UUID NOT NULL REFERENCES public.preparations(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_preparations_user_id ON public.preparations(user_id);
CREATE INDEX idx_preparations_created_at ON public.preparations(created_at DESC);
CREATE INDEX idx_timeline_events_preparation_id ON public.timeline_events(preparation_id);
CREATE INDEX idx_patient_concerns_preparation_id ON public.patient_concerns(preparation_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.preparations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patient_concerns ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- RLS Policies for preparations table
CREATE POLICY "Users can view their own preparations"
  ON public.preparations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create preparations"
  ON public.preparations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preparations"
  ON public.preparations FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own preparations"
  ON public.preparations FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for timeline_events table
CREATE POLICY "Users can view timeline events for their preparations"
  ON public.timeline_events FOR SELECT
  USING (
    preparation_id IN (
      SELECT id FROM public.preparations WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create timeline events for their preparations"
  ON public.timeline_events FOR INSERT
  WITH CHECK (
    preparation_id IN (
      SELECT id FROM public.preparations WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for patient_concerns table
CREATE POLICY "Users can view concerns for their preparations"
  ON public.patient_concerns FOR SELECT
  USING (
    preparation_id IN (
      SELECT id FROM public.preparations WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create concerns for their preparations"
  ON public.patient_concerns FOR INSERT
  WITH CHECK (
    preparation_id IN (
      SELECT id FROM public.preparations WHERE user_id = auth.uid()
    )
  );
