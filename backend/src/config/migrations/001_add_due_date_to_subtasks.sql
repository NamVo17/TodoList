-- Migration: Add due_date column to sub_tasks table
-- This migration adds time tracking support to subtasks
-- Run this in Supabase SQL editor if you already have the database set up

-- Add due_date column to sub_tasks table
ALTER TABLE sub_tasks
ADD COLUMN IF NOT EXISTS due_date TIMESTAMP WITH TIME ZONE;

-- Create an index on due_date for better query performance
CREATE INDEX IF NOT EXISTS idx_sub_tasks_due_date ON sub_tasks(due_date);
