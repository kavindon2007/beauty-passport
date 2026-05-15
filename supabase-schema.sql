-- Create profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT UNIQUE,
    beauty_score NUMERIC DEFAULT 0,
    skin_type TEXT,
    hair_health TEXT,
    skin_tags TEXT[] DEFAULT '{}',
    hair_tags TEXT[] DEFAULT '{}',
    lifestyle_tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create visits table
CREATE TABLE visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    branch_name TEXT,
    service_done TEXT,
    stylist_name TEXT,
    stylist_notes TEXT,
    products_used TEXT[] DEFAULT '{}',
    service_rating INT CHECK (service_rating >= 1 AND service_rating <= 5),
    visit_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create recommendations table
CREATE TABLE recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    recommendation_type TEXT, -- "today_service", "home_care", "journey"
    content JSONB,
    generated_at TIMESTAMPTZ DEFAULT NOW(),
    valid_until DATE
);

-- Create quiz_responses table
CREATE TABLE quiz_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    answers JSONB,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;

-- Simple RLS Policies (Users can only see/edit their own data)
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view own visits" ON visits FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Users can view own recommendations" ON recommendations FOR SELECT USING (auth.uid() = customer_id);

-- Helper for updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION handle_updated_at();

-- SEED DATA (For Hackathon Demo)
-- Note: In a real app, these UUIDs would match auth.users
-- We use static UUIDs for predictable testing

-- 1. Priya Sharma
INSERT INTO profiles (id, full_name, phone, beauty_score, skin_type, hair_health, skin_tags, hair_tags, lifestyle_tags)
VALUES 
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Priya Sharma', '9840012345', 8.4, 'Combined/Oily', 'Moderate', ARRAY['oily_tzone', 'clogged_pores'], ARRAY['wavy', 'frizzy'], ARRAY['humid_climate']);

-- 2. Meera Krishnan
INSERT INTO profiles (id, full_name, phone, beauty_score, skin_type, hair_health, skin_tags, hair_tags, lifestyle_tags)
VALUES 
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Meera Krishnan', '9840067890', 7.2, 'Dry', 'Damaged', ARRAY['flaky', 'sensitive'], ARRAY['straight', 'thinning'], ARRAY['hard_water']);

-- 3. Kavitha Rajan
INSERT INTO profiles (id, full_name, phone, beauty_score, skin_type, hair_health, skin_tags, hair_tags, lifestyle_tags)
VALUES 
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Kavitha Rajan', '9840054321', 6.8, 'Oily', 'Strong', ARRAY['acne_prone', 'pigmentation'], ARRAY['curly', 'voluminous'], ARRAY['outdoor_lifestyle']);

-- Past Visits for Priya
INSERT INTO visits (customer_id, branch_name, service_done, stylist_name, stylist_notes, products_used, service_rating, visit_date)
VALUES 
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Naturals Anna Nagar', 'Hydra Facial', 'Anjali', 'Skin showed immediate glow. Recommended tea tree serum.', ARRAY['Naturals Tea Tree Cleanser', 'Hydra Serum'], 5, '2026-04-10'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Naturals Anna Nagar', 'Hair Spa', 'Kumar', 'Scalp was dry. Applied argan oil mask.', ARRAY['Wella Argan Mask'], 4, '2026-03-15'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Naturals Anna Nagar', 'Threading', 'Anjali', 'Standard service.', ARRAY[], 5, '2026-05-01');

-- Past Visits for Meera
INSERT INTO visits (customer_id, branch_name, service_done, stylist_name, stylist_notes, products_used, service_rating, visit_date)
VALUES 
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Naturals Race Course', 'Deep Conditioning', 'Sarah', 'Hair is extremely dry from hard water.', ARRAY['Moroccanoil Repair'], 4, '2026-04-20'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Naturals Race Course', 'Glow Facial', 'Priya', 'Sensitive skin reaction noted.', ARRAY['Aloe Vera Gel'], 3, '2026-03-28');

-- Past Visits for Kavitha
INSERT INTO visits (customer_id, branch_name, service_done, stylist_name, stylist_notes, products_used, service_rating, visit_date)
VALUES 
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Naturals KK Nagar', 'Anti-Acne Treatment', 'Suresh', 'Active breakouts reduced.', ARRAY['Salicylic Acid Peel'], 5, '2026-04-15'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Naturals KK Nagar', 'Hair Cut', 'Suresh', 'Layered cut for curly hair.', ARRAY['Loreal Curl Cream'], 5, '2026-02-10');
