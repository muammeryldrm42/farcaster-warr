-- ============================================
-- FARCASTER WAR - Database Schema
-- Run this in Supabase SQL editor when ready
-- ============================================

CREATE TABLE IF NOT EXISTS players (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  fid BIGINT UNIQUE NOT NULL,
  username TEXT DEFAULT '',
  display_name TEXT DEFAULT '',
  pfp_url TEXT DEFAULT '',
  gold INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  xp INTEGER DEFAULT 0,
  sword_level INTEGER DEFAULT 0,
  shield_level INTEGER DEFAULT 0,
  horse_level INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_players_fid ON players(fid);
CREATE INDEX IF NOT EXISTS idx_players_level ON players(level DESC);

-- Leaderboard view
CREATE OR REPLACE VIEW leaderboard AS
SELECT
  fid, username, display_name, pfp_url,
  level, gold,
  sword_level, shield_level, horse_level,
  (level * 10 + sword_level * 5 + shield_level * 4 + horse_level * 3) AS power_score
FROM players
ORDER BY power_score DESC
LIMIT 100;

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER players_updated_at
  BEFORE UPDATE ON players
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
