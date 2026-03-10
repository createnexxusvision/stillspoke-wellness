-- StillSpoke Wellness — Initial Database Schema
-- Run in Supabase SQL Editor
-- Version: 1.0 | Date: 2026-03-09

-- ─── Extensions ───
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── Profiles (extends auth.users) ───
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  membership_tier TEXT NOT NULL DEFAULT 'free'
    CHECK (membership_tier IN ('free', 'rooted', 'grounded', 'sacred')),
  stripe_customer_id TEXT UNIQUE,
  bio TEXT,
  location TEXT,
  timezone TEXT DEFAULT 'America/New_York',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── Subscriptions ───
CREATE TABLE public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT NOT NULL
    CHECK (status IN ('active', 'canceled', 'past_due', 'trialing', 'incomplete')),
  plan TEXT NOT NULL,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER subscriptions_updated_at
  BEFORE UPDATE ON public.subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── Bookings ───
CREATE TABLE public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles ON DELETE SET NULL,
  cal_booking_uid TEXT UNIQUE,
  session_type TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  status TEXT NOT NULL DEFAULT 'confirmed'
    CHECK (status IN ('confirmed', 'canceled', 'completed', 'no_show')),
  payment_intent_id TEXT,
  amount_cents INTEGER,
  currency TEXT NOT NULL DEFAULT 'usd',
  notes TEXT,
  zoom_link TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Newsletter Subscribers ───
CREATE TABLE public.subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  interests TEXT[],
  confirmed BOOLEAN NOT NULL DEFAULT false,
  mailchimp_id TEXT,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ
);

-- ─── Payments (unified ledger) ───
CREATE TABLE public.payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles ON DELETE SET NULL,
  provider TEXT NOT NULL CHECK (provider IN ('stripe', 'coinbase')),
  external_id TEXT UNIQUE NOT NULL,
  amount_cents INTEGER,
  currency TEXT NOT NULL DEFAULT 'usd',
  status TEXT NOT NULL CHECK (status IN ('pending', 'succeeded', 'failed', 'refunded')),
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Stripe Events (idempotency log) ───
CREATE TABLE public.stripe_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  stripe_event_id TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,
  processed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Metaverse Sessions (analytics) ───
CREATE TABLE public.world_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles ON DELETE SET NULL,
  environment TEXT NOT NULL,
  season TEXT,
  time_of_day TEXT,
  duration_seconds INTEGER,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Events (upcoming sessions/ceremonies) ───
CREATE TABLE public.events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL,
  location TEXT,
  virtual_link TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  capacity INTEGER,
  price_cents INTEGER NOT NULL DEFAULT 0,
  stripe_price_id TEXT,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Row Level Security ───

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.world_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own
CREATE POLICY "profiles_own_select" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_own_update" ON public.profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Subscriptions: users see their own
CREATE POLICY "subscriptions_own" ON public.subscriptions
  FOR ALL USING (auth.uid() = user_id);

-- Bookings: users see their own
CREATE POLICY "bookings_own" ON public.bookings
  FOR ALL USING (auth.uid() = user_id);

-- Payments: users see their own
CREATE POLICY "payments_own" ON public.payments
  FOR SELECT USING (auth.uid() = user_id);

-- World sessions: users see their own
CREATE POLICY "world_sessions_own" ON public.world_sessions
  FOR ALL USING (auth.uid() = user_id);

-- Events: everyone can read published events
CREATE POLICY "events_published_select" ON public.events
  FOR SELECT USING (published = true);

-- Stripe events: no direct user access (admin only via service role)
CREATE POLICY "stripe_events_deny_all" ON public.stripe_events
  FOR ALL USING (false);

-- Subscribers: own record only
CREATE POLICY "subscribers_own" ON public.subscribers
  FOR SELECT USING (
    email = (SELECT email FROM public.profiles WHERE id = auth.uid())
  );

-- ─── Indexes ───

CREATE INDEX idx_subscriptions_user ON public.subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe ON public.subscriptions(stripe_subscription_id);
CREATE INDEX idx_bookings_user ON public.bookings(user_id);
CREATE INDEX idx_bookings_scheduled ON public.bookings(scheduled_at);
CREATE INDEX idx_payments_user ON public.payments(user_id);
CREATE INDEX idx_payments_external ON public.payments(external_id);
CREATE INDEX idx_world_sessions_user ON public.world_sessions(user_id);
CREATE INDEX idx_events_starts_at ON public.events(starts_at);
CREATE INDEX idx_stripe_events_id ON public.stripe_events(stripe_event_id);

-- ─── Comments for documentation ───

COMMENT ON TABLE public.profiles IS 'Extended user profiles, linked to Supabase auth.users';
COMMENT ON TABLE public.subscriptions IS 'Stripe subscription records per user';
COMMENT ON TABLE public.bookings IS 'Session bookings (Cal.com + manual)';
COMMENT ON TABLE public.payments IS 'Unified payment log for Stripe + Coinbase';
COMMENT ON TABLE public.stripe_events IS 'Idempotency log for Stripe webhooks';
COMMENT ON TABLE public.world_sessions IS 'Metaverse usage analytics (privacy-first)';
COMMENT ON TABLE public.subscribers IS 'Newsletter subscribers (The Still)';
COMMENT ON TABLE public.events IS 'Upcoming events published on the site';
