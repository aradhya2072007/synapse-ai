-- Create the courses table
CREATE TABLE IF NOT EXISTS courses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
    icon_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read courses (for demo purposes)
CREATE POLICY "Allow public read access" ON courses
    FOR SELECT
    USING (true);

-- Insert seed data
INSERT INTO courses (title, progress, icon_name) VALUES
    ('Advanced React Patterns', 75, 'Atom'),
    ('TypeScript Masterclass', 45, 'FileCode2'),
    ('Next.js App Router Deep Dive', 90, 'Rocket'),
    ('Framer Motion Animations', 30, 'Sparkles');

-- Create an index for faster queries
CREATE INDEX IF NOT EXISTS idx_courses_created_at ON courses(created_at DESC);
