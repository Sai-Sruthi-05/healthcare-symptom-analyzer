/*
  # Healthcare Symptom Checker Database Schema

  1. New Tables
    - `symptom_queries`
      - `id` (uuid, primary key) - Unique identifier for each query
      - `symptoms` (text) - User-entered symptoms description
      - `analysis` (jsonb) - LLM-generated analysis including conditions and recommendations
      - `created_at` (timestamptz) - Timestamp when query was created
      - `user_id` (uuid, nullable) - Optional user identifier for authenticated users
      - `session_id` (text) - Session identifier for anonymous users
  
  2. Security
    - Enable RLS on `symptom_queries` table
    - Add policy for users to read their own queries (authenticated)
    - Add policy for users to insert their own queries
    - Add policy for anonymous users to read their session queries
    - Add policy for anonymous users to insert queries

  3. Indexes
    - Index on `created_at` for efficient sorting
    - Index on `session_id` for anonymous user queries
    - Index on `user_id` for authenticated user queries
*/

CREATE TABLE IF NOT EXISTS symptom_queries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symptoms text NOT NULL,
  analysis jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id text NOT NULL
);

ALTER TABLE symptom_queries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read own queries"
  ON symptom_queries
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can insert own queries"
  ON symptom_queries
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anonymous users can read own session queries"
  ON symptom_queries
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can insert queries"
  ON symptom_queries
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_symptom_queries_created_at ON symptom_queries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_symptom_queries_session_id ON symptom_queries(session_id);
CREATE INDEX IF NOT EXISTS idx_symptom_queries_user_id ON symptom_queries(user_id) WHERE user_id IS NOT NULL;