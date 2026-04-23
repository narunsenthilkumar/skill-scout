-- Create simple users table for signup form (name + email)
CREATE TABLE public.users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Public demo signup table: anyone can insert and read.
-- NOTE: This is intentional for a demo signup list. Do not store sensitive data here.
CREATE POLICY "Anyone can sign up"
  ON public.users FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view signups"
  ON public.users FOR SELECT
  TO anon, authenticated
  USING (true);