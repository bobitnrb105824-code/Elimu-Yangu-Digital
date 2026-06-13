-- =============================================================================
-- NPK PROFILES TABLE MIGRATION FOR SUPABASE
-- =============================================================================
-- Run this in Supabase SQL Editor
-- Instructions:
-- 1. Copy and paste this into your Supabase SQL Editor
-- 2. Click "Run" to execute
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. CREATE PROFILES TABLE
-- -----------------------------------------------------------------------------

CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
    username TEXT UNIQUE,
    full_name TEXT,
    phone_number TEXT,
    avatar_url TEXT,
    bio TEXT,
    
    -- Program-specific fields
    role TEXT CHECK (role IN ('student', 'mentor', 'parent', 'admin')) DEFAULT 'student',
    program_enrolled TEXT,
    school_name TEXT,
    is_teen_mother BOOLEAN DEFAULT FALSE,
    
    -- Learning stats
    current_level TEXT DEFAULT 'Beginner',
    streak_days INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 2. ENABLE ROW-LEVEL SECURITY (RLS)
-- -----------------------------------------------------------------------------

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- 3. CREATE RLS POLICIES
-- -----------------------------------------------------------------------------

-- Policy 1: Users can READ their own profile
CREATE POLICY "Users can read own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Policy 2: Users can UPDATE their own profile
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
USING (auth.uid() = id);

-- Policy 3: Users can INSERT their own profile (via Trigger)
CREATE POLICY "Users can insert own profile"
ON public.profiles
FOR INSERT
WITH CHECK (auth.uid() = id);

-- Policy 4: Admins can READ all profiles
-- (Requires a service_role key or admin check in app logic)
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    )
    OR 
    -- Allow service role (SUPABASE_SERVICE_KEY) full access
    (current_setting('request.auth.role', true) = 'service_role')
);

-- Policy 5: Mentors can READ student profiles (for tracking)
CREATE POLICY "Mentors can view student profiles"
ON public.profiles
FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.profiles p
        WHERE p.id = auth.uid() AND p.role = 'mentor'
    )
    AND role = 'student'
);

-- -----------------------------------------------------------------------------
-- 4. CREATE INDEX FOR PERFORMANCE
-- -----------------------------------------------------------------------------

CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_profiles_username ON public.profiles(username);

-- -----------------------------------------------------------------------------
-- 5. TRIGGER: AUTO-CREATE PROFILE ON USER SIGNUP
-- -----------------------------------------------------------------------------

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, username, full_name, role)
    VALUES (
        NEW.id,
        CASE 
            WHEN NEW.raw_user_meta_data->>'username' IS NOT NULL 
            THEN NEW.raw_user_meta_data->>'username'
            ELSE 'user_' || LEFT(NEW.id::TEXT, 8)
        END,
        COALESCE(
            NEW.raw_user_meta_data->>'full_name',
            NEW.raw_user_meta_data->>'name',
            'New Student'
        ),
        COALESCE(
            NEW.raw_user_meta_data->>'role',
            'student'
        )
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger that runs AFTER insert into auth.users
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 6. TRIGGER: UPDATE TIMESTAMP ON CHANGE
-- -----------------------------------------------------------------------------

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION public.handle_profile_update()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update timestamp
CREATE TRIGGER on_profile_updated
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_profile_update();

-- -----------------------------------------------------------------------------
-- 7. REAL-TIME SUBSCRIPTION (Optional - for live updates)
-- -----------------------------------------------------------------------------

ALTER PUBLICATION supabase_realtime ADD TABLE public.profiles;

-- -----------------------------------------------------------------------------
-- 8. STORAGE BUCKET FOR AVATARS
-- -----------------------------------------------------------------------------

-- Create avatar bucket if not exists
INSERT INTO storage.buckets (id, name, public, allowed_mime_types, file_size_limit)
VALUES ('avatars', 'avatars', true, ARRAY['image/png', 'image/jpeg'], 5242880)
ON CONFLICT (id) DO NOTHING;

-- Storage policy for avatars (owner only can upload)
CREATE POLICY "Avatar upload for own user"
ON storage.objects
FOR INSERT
WITH CHECK (
    bucket_id = 'avatars' 
    AND auth.uid()::TEXT = (storage.foldername(name))[1]
);

-- Anyone can view avatars
CREATE POLICY "Avatar public read"
ON storage.objects
FOR SELECT
USING (bucket_id = 'avatars');
