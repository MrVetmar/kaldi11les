-- ============================================
-- BUDGET SUPPORT ADMIN - SUPABASE SCHEMA
-- Run this in Supabase SQL Editor
-- ============================================

-- Tickets table
CREATE TABLE IF NOT EXISTS tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_email TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  admin_reply TEXT,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ANSWERED')),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  answered_at TIMESTAMPTZ
);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_tickets_user_id ON tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at DESC);

-- Trigger function for notification preparation
CREATE OR REPLACE FUNCTION on_ticket_answered()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'ANSWERED' AND (OLD.status IS NULL OR OLD.status = 'PENDING') THEN
    -- Update answered_at timestamp
    NEW.answered_at = NOW();
    -- Log for notification system (can be extended with pg_notify or webhook)
    RAISE NOTICE 'Ticket % answered for user %', NEW.id, NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS ticket_answered_trigger ON tickets;
CREATE TRIGGER ticket_answered_trigger
  BEFORE UPDATE ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION on_ticket_answered();

-- Enable Row Level Security
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Service role full access" ON tickets;
DROP POLICY IF EXISTS "Allow insert for all" ON tickets;
DROP POLICY IF EXISTS "Allow select for all" ON tickets;
DROP POLICY IF EXISTS "Allow update for authenticated" ON tickets;

-- Service role can do everything (for admin panel API routes)
CREATE POLICY "Service role full access" ON tickets
  FOR ALL 
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Allow insert for mobile app (anon users can create tickets)
CREATE POLICY "Allow insert for all" ON tickets
  FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Allow select for all (mobile app can read their own tickets)
CREATE POLICY "Allow select for all" ON tickets
  FOR SELECT 
  TO anon
  USING (true);

-- Allow update for authenticated users (admin panel)
CREATE POLICY "Allow update for authenticated" ON tickets
  FOR UPDATE 
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================
-- INSERT INTO tickets (user_id, user_email, subject, message, status)
-- VALUES 
--   ('U-48291', 'ahmet.k@mail.com', 'Hesap bakiyesi güncellenmiyor', 'Merhaba, dün gerçekleştirdiğim harcamalar hesabıma yansımadı.', 'PENDING'),
--   ('U-19374', 'elif.s@mail.com', 'Bütçe kategorisi eklenemiyor', 'Yeni bir bütçe kategorisi eklemeye çalışıyorum ancak çalışmıyor.', 'PENDING');
