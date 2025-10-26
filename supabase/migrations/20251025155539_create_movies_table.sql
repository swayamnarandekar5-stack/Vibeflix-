/*
  # Create Movies Database Schema

  ## Overview
  This migration creates the movies table for storing movie information with mood associations,
  language, and release year data for the movie recommender application.

  ## New Tables
  
  ### `movies`
  - `id` (uuid, primary key) - Unique identifier for each movie
  - `title` (text, required) - Movie title
  - `description` (text, required) - Movie plot/synopsis
  - `mood` (text, required) - Associated mood (happy, sad, excited, romantic, thoughtful, scared, adventurous, relaxed)
  - `language` (text, required) - Movie language (English, Spanish, French, Hindi, Japanese, Korean, etc.)
  - `year` (integer, required) - Release year
  - `poster_url` (text) - URL to movie poster image
  - `rating` (numeric) - Movie rating (0-10)
  - `created_at` (timestamptz) - Timestamp of record creation
  
  ## Security
  - Enable Row Level Security (RLS) on movies table
  - Add policy allowing public read access (movies are publicly viewable content)
  - No write access through RLS (data managed by admin/backend only)

  ## Notes
  - Movies are publicly accessible content, so SELECT policy allows unauthenticated access
  - Write operations should be handled through admin interfaces or Edge Functions
  - Mood values should match the emoji selector in the frontend
*/

-- Create movies table
CREATE TABLE IF NOT EXISTS movies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  mood text NOT NULL,
  language text NOT NULL,
  year integer NOT NULL,
  poster_url text,
  rating numeric(3, 1) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE movies ENABLE ROW LEVEL SECURITY;

-- Allow public read access to movies
CREATE POLICY "Anyone can view movies"
  ON movies
  FOR SELECT
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_movies_mood ON movies(mood);
CREATE INDEX IF NOT EXISTS idx_movies_language ON movies(language);
CREATE INDEX IF NOT EXISTS idx_movies_year ON movies(year);